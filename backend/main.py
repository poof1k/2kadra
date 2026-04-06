import os
import uuid
from pathlib import Path
from typing import Annotated
from fastapi import Depends, FastAPI, File, Form, HTTPException, UploadFile, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from fastapi.staticfiles import StaticFiles
from sqlalchemy import inspect, text
from sqlalchemy.orm import Session
import auth_utils
from database import Base, engine, get_db
from models import User, UserFollow, Video
from schemas import (
    LoginBody,
    RegisterEmail,
    RegisterPhone,
    TokenResponse,
    UserBrief,
    UserProfileOut,
    UserPublic,
    VideoOut,
    VideoUpdate,
)
SECRET_KEY = os.getenv("JWT_SECRET", auth_utils.SECRET_KEY)
UPLOAD_ROOT = Path(__file__).resolve().parent / "uploads"
VIDEOS_DIR = UPLOAD_ROOT / "videos"
POSTERS_DIR = UPLOAD_ROOT / "posters"
AVATARS_DIR = UPLOAD_ROOT / "avatars"
COVERS_DIR = UPLOAD_ROOT / "covers"
ALLOWED_VIDEO_EXT = {".mp4", ".webm", ".mov", ".mkv"}
ALLOWED_POSTER_EXT = {".jpg", ".jpeg", ".png", ".webp"}
ALLOWED_PROFILE_IMAGE_EXT = ALLOWED_POSTER_EXT
for _d in (VIDEOS_DIR, POSTERS_DIR, AVATARS_DIR, COVERS_DIR):
    _d.mkdir(parents=True, exist_ok=True)
def ensure_user_media_columns() -> None:
    insp = inspect(engine)
    cols = {c["name"] for c in insp.get_columns("users")}
    with engine.begin() as conn:
        if "avatar_file" not in cols:
            conn.execute(text("ALTER TABLE users ADD COLUMN avatar_file VARCHAR(400)"))
        if "cover_file" not in cols:
            conn.execute(text("ALTER TABLE users ADD COLUMN cover_file VARCHAR(400)"))


def ensure_video_metadata_columns() -> None:
    insp = inspect(engine)
    cols = {c["name"] for c in insp.get_columns("videos")}
    with engine.begin() as conn:
        if "genre" not in cols:
            conn.execute(text("ALTER TABLE videos ADD COLUMN genre VARCHAR(120)"))
        if "year_created" not in cols:
            conn.execute(text("ALTER TABLE videos ADD COLUMN year_created INTEGER"))
        if "tags" not in cols:
            conn.execute(text("ALTER TABLE videos ADD COLUMN tags TEXT"))
ensure_user_media_columns()
ensure_video_metadata_columns()
Base.metadata.create_all(bind=engine)
app = FastAPI(title="Два кадра API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
security = HTTPBearer(auto_error=False)
def get_current_user(
    creds: Annotated[HTTPAuthorizationCredentials | None, Depends(security)],
    db: Annotated[Session, Depends(get_db)],
) -> User:
    if creds is None or not creds.credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Требуется авторизация",
        )
    user_id = auth_utils.decode_token(creds.credentials, SECRET_KEY)
    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Недействительный токен",
        )
    try:
        uid = int(user_id)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Недействительный токен",
        )
    user = db.query(User).filter(User.id == uid).first()
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Пользователь не найден",
        )
    return user
def get_current_user_optional(
    creds: Annotated[HTTPAuthorizationCredentials | None, Depends(security)],
    db: Annotated[Session, Depends(get_db)],
) -> User | None:
    if creds is None or not creds.credentials:
        return None
    user_id = auth_utils.decode_token(creds.credentials, SECRET_KEY)
    if user_id is None:
        return None
    try:
        uid = int(user_id)
    except ValueError:
        return None
    return db.query(User).filter(User.id == uid).first()
def counts_for_user(db: Session, user_id: int) -> tuple[int, int, int]:
    following = db.query(UserFollow).filter(UserFollow.follower_id == user_id).count()
    followers = db.query(UserFollow).filter(UserFollow.following_id == user_id).count()
    videos = db.query(Video).filter(Video.owner_id == user_id).count()
    return following, followers, videos
def user_to_public(db: Session, u: User) -> UserPublic:
    fc, fl, vc = counts_for_user(db, u.id)
    return UserPublic(
        id=u.id,
        email=u.email,
        phone=u.phone,
        display_name=u.display_name,
        avatar_url=f"/uploads/avatars/{u.avatar_file}" if u.avatar_file else None,
        cover_url=f"/uploads/covers/{u.cover_file}" if u.cover_file else None,
        following_count=fc,
        followers_count=fl,
        videos_count=vc,
    )
def user_brief(u: User) -> UserBrief:
    return UserBrief(
        id=u.id,
        display_name=u.display_name,
        avatar_url=f"/uploads/avatars/{u.avatar_file}" if u.avatar_file else None,
    )
def video_to_out(v: Video) -> VideoOut:
    return VideoOut(
        id=v.id,
        owner_id=v.owner_id,
        title=v.title,
        description=v.description,
        genre=v.genre,
        year_created=v.year_created,
        tags=v.tags,
        video_url=f"/uploads/videos/{v.video_file}",
        poster_url=f"/uploads/posters/{v.poster_file}",
        created_at=v.created_at.isoformat() if v.created_at else None,
    )
CHUNK_SIZE = 1024 * 1024
async def _stream_upload_to_file(upload: UploadFile, dest: Path) -> None:
    with dest.open("wb") as fh:
        while True:
            chunk = await upload.read(CHUNK_SIZE)
            if not chunk:
                break
            fh.write(chunk)
def _require_ext(name: str | None, allowed: set[str], label: str) -> str:
    if not name or not Path(name).suffix:
        raise HTTPException(400, detail=f"Укажите файл с расширением ({label})")
    ext = Path(name).suffix.lower()
    if ext not in allowed:
        raise HTTPException(
            400,
            detail=f"{label}: допустимы {', '.join(sorted(allowed))}",
        )
    return ext
def _unlink_if_exists(path: Path) -> None:
    if path.is_file():
        path.unlink()


def _normalize_opt_text(v: str | None) -> str | None:
    if v is None:
        return None
    s = v.strip()
    return s if s else None


def _normalize_year(v: str | int | None) -> int | None:
    if v is None:
        return None
    year: int
    if isinstance(v, int):
        year = v
    else:
        raw = v.strip()
        if raw == "":
            return None
        if not raw.isdigit():
            raise HTTPException(400, detail="Год создания должен быть числом")
        year = int(raw)
    if year < 1888 or year > 2100:
        raise HTTPException(400, detail="Год создания: от 1888 до 2100")
    return year
def build_user_profile_out(user_id: int, db: Session, viewer: User | None) -> UserProfileOut:
    target = db.query(User).filter(User.id == user_id).first()
    if target is None:
        raise HTTPException(404, detail="Пользователь не найден")
    fc, fl, vc = counts_for_user(db, user_id)
    is_following: bool | None = None
    if viewer is not None and viewer.id != user_id:
        is_following = (
            db.query(UserFollow)
            .filter(
                UserFollow.follower_id == viewer.id,
                UserFollow.following_id == user_id,
            )
            .first()
            is not None
        )
    return UserProfileOut(
        id=target.id,
        display_name=target.display_name,
        avatar_url=f"/uploads/avatars/{target.avatar_file}" if target.avatar_file else None,
        cover_url=f"/uploads/covers/{target.cover_file}" if target.cover_file else None,
        following_count=fc,
        followers_count=fl,
        videos_count=vc,
        is_following=is_following,
    )
@app.post("/api/auth/register/email", response_model=TokenResponse)
def register_email(body: RegisterEmail, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == body.email.lower()).first():
        raise HTTPException(status_code=400, detail="Этот email уже зарегистрирован")
    display = body.display_name
    if not display:
        display = body.email.split("@")[0]
    user = User(
        email=body.email.lower(),
        phone=None,
        hashed_password=auth_utils.hash_password(body.password),
        display_name=display,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    token = auth_utils.create_access_token(str(user.id), SECRET_KEY)
    return TokenResponse(access_token=token)
@app.post("/api/auth/register/phone", response_model=TokenResponse)
def register_phone(body: RegisterPhone, db: Session = Depends(get_db)):
    phone = auth_utils.normalize_phone(body.phone)
    if phone is None:
        raise HTTPException(
            status_code=400,
            detail="Некорректный номер телефона. Используйте формат +7 или 8XXXXXXXXXX",
        )
    if db.query(User).filter(User.phone == phone).first():
        raise HTTPException(status_code=400, detail="Этот номер уже зарегистрирован")
    display = body.display_name or "Пользователь"
    user = User(
        email=None,
        phone=phone,
        hashed_password=auth_utils.hash_password(body.password),
        display_name=display,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    token = auth_utils.create_access_token(str(user.id), SECRET_KEY)
    return TokenResponse(access_token=token)
@app.post("/api/auth/login", response_model=TokenResponse)
def login(body: LoginBody, db: Session = Depends(get_db)):
    identifier = body.identifier.strip()
    user: User | None = None
    if auth_utils.is_probably_email(identifier):
        user = db.query(User).filter(User.email == identifier.lower()).first()
    else:
        phone = auth_utils.normalize_phone(identifier)
        if phone:
            user = db.query(User).filter(User.phone == phone).first()
        if user is None:
            user = db.query(User).filter(User.phone == identifier.strip()).first()
    if user is None or not auth_utils.verify_password(body.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Неверный логин или пароль")
    token = auth_utils.create_access_token(str(user.id), SECRET_KEY)
    return TokenResponse(access_token=token)
@app.get("/api/health")
def api_health():
    return {"status": "ok", "video_upload_size_limit_bytes": None}
@app.get("/api/me", response_model=UserPublic)
def me(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return user_to_public(db, user)
@app.post("/api/me/avatar", response_model=UserPublic)
async def upload_avatar(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    ext = _require_ext(file.filename, ALLOWED_PROFILE_IMAGE_EXT, "Аватар")
    if user.avatar_file:
        _unlink_if_exists(AVATARS_DIR / user.avatar_file)
    name = f"{uuid.uuid4().hex}{ext}"
    await _stream_upload_to_file(file, AVATARS_DIR / name)
    user.avatar_file = name
    db.commit()
    db.refresh(user)
    return user_to_public(db, user)
@app.post("/api/me/cover", response_model=UserPublic)
async def upload_cover(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    ext = _require_ext(file.filename, ALLOWED_PROFILE_IMAGE_EXT, "Фон профиля")
    if user.cover_file:
        _unlink_if_exists(COVERS_DIR / user.cover_file)
    name = f"{uuid.uuid4().hex}{ext}"
    await _stream_upload_to_file(file, COVERS_DIR / name)
    user.cover_file = name
    db.commit()
    db.refresh(user)
    return user_to_public(db, user)
@app.get("/api/users/{user_id}/profile", response_model=UserProfileOut)
def get_user_profile(
    user_id: int,
    db: Session = Depends(get_db),
    viewer: Annotated[User | None, Depends(get_current_user_optional)] = None,
):
    return build_user_profile_out(user_id, db, viewer)
@app.get("/api/users/{user_id}/followers", response_model=list[UserBrief])
def list_followers(user_id: int, db: Session = Depends(get_db)):
    if db.query(User).filter(User.id == user_id).first() is None:
        raise HTTPException(404, detail="Пользователь не найден")
    rows = (
        db.query(User)
        .join(UserFollow, UserFollow.follower_id == User.id)
        .filter(UserFollow.following_id == user_id)
        .order_by(UserFollow.created_at.desc())
        .all()
    )
    return [user_brief(u) for u in rows]
@app.get("/api/users/{user_id}/following", response_model=list[UserBrief])
def list_following(user_id: int, db: Session = Depends(get_db)):
    if db.query(User).filter(User.id == user_id).first() is None:
        raise HTTPException(404, detail="Пользователь не найден")
    rows = (
        db.query(User)
        .join(UserFollow, UserFollow.following_id == User.id)
        .filter(UserFollow.follower_id == user_id)
        .order_by(UserFollow.created_at.desc())
        .all()
    )
    return [user_brief(u) for u in rows]
@app.post("/api/users/{user_id}/follow", response_model=UserProfileOut)
def follow_user(
    user_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    if user_id == user.id:
        raise HTTPException(400, detail="Нельзя подписаться на самого себя")
    target = db.query(User).filter(User.id == user_id).first()
    if target is None:
        raise HTTPException(404, detail="Пользователь не найден")
    exists = (
        db.query(UserFollow)
        .filter(
            UserFollow.follower_id == user.id,
            UserFollow.following_id == user_id,
        )
        .first()
    )
    if exists is None:
        db.add(UserFollow(follower_id=user.id, following_id=user_id))
        db.commit()
    return build_user_profile_out(user_id, db, user)
@app.delete("/api/users/{user_id}/follow", response_model=UserProfileOut)
def unfollow_user(
    user_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    if user_id == user.id:
        raise HTTPException(400, detail="Некорректный запрос")
    target = db.query(User).filter(User.id == user_id).first()
    if target is None:
        raise HTTPException(404, detail="Пользователь не найден")
    db.query(UserFollow).filter(
        UserFollow.follower_id == user.id,
        UserFollow.following_id == user_id,
    ).delete()
    db.commit()
    return build_user_profile_out(user_id, db, user)
@app.post("/api/videos", response_model=VideoOut)
async def upload_video(
    title: Annotated[str, Form()],
    description: Annotated[str | None, Form()] = None,
    genre: Annotated[str | None, Form()] = None,
    year_created: Annotated[str | None, Form()] = None,
    tags: Annotated[str | None, Form()] = None,
    video: UploadFile = File(...),
    poster: UploadFile = File(...),
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    t = title.strip()
    if len(t) < 1 or len(t) > 200:
        raise HTTPException(400, detail="Название: от 1 до 200 символов")
    v_ext = _require_ext(video.filename, ALLOWED_VIDEO_EXT, "Видео")
    p_ext = _require_ext(poster.filename, ALLOWED_POSTER_EXT, "Заставка")
    v_name = f"{uuid.uuid4().hex}{v_ext}"
    p_name = f"{uuid.uuid4().hex}{p_ext}"
    v_path = VIDEOS_DIR / v_name
    p_path = POSTERS_DIR / p_name
    await _stream_upload_to_file(video, v_path)
    await _stream_upload_to_file(poster, p_path)
    desc = _normalize_opt_text(description)
    genre_clean = _normalize_opt_text(genre)
    tags_clean = _normalize_opt_text(tags)
    year = _normalize_year(year_created)
    if genre_clean and len(genre_clean) > 120:
        raise HTTPException(400, detail="Жанр: максимум 120 символов")
    row = Video(
        owner_id=user.id,
        title=t,
        description=desc,
        genre=genre_clean,
        year_created=year,
        tags=tags_clean,
        video_file=v_name,
        poster_file=p_name,
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return video_to_out(row)
@app.patch("/api/videos/{video_id}", response_model=VideoOut)
def patch_video(
    video_id: int,
    body: VideoUpdate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    data = body.model_dump(exclude_unset=True)
    if not data:
        raise HTTPException(400, detail="Нет полей для обновления")
    row = db.query(Video).filter(Video.id == video_id).first()
    if row is None:
        raise HTTPException(404, detail="Видео не найдено")
    if row.owner_id != user.id:
        raise HTTPException(403, detail="Нет прав на редактирование")
    if "title" in data:
        t = data["title"]
        if t is None or len(t) < 1 or len(t) > 200:
            raise HTTPException(400, detail="Название: от 1 до 200 символов")
        row.title = t
    if "description" in data:
        row.description = data["description"]
    if "genre" in data:
        g = data["genre"]
        if g is not None and len(g) > 120:
            raise HTTPException(400, detail="Жанр: максимум 120 символов")
        row.genre = g
    if "year_created" in data:
        row.year_created = _normalize_year(data["year_created"])
    if "tags" in data:
        row.tags = data["tags"]
    db.commit()
    db.refresh(row)
    return video_to_out(row)
@app.get("/api/videos", response_model=list[VideoOut])
def list_videos(db: Session = Depends(get_db)):
    rows = db.query(Video).order_by(Video.created_at.desc()).all()
    return [video_to_out(v) for v in rows]
@app.get("/api/videos/my", response_model=list[VideoOut])
def my_videos(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    rows = (
        db.query(Video)
        .filter(Video.owner_id == user.id)
        .order_by(Video.created_at.desc())
        .all()
    )
    return [video_to_out(v) for v in rows]
@app.get("/api/videos/{video_id}", response_model=VideoOut)
def get_video(video_id: int, db: Session = Depends(get_db)):
    row = db.query(Video).filter(Video.id == video_id).first()
    if row is None:
        raise HTTPException(404, detail="Видео не найдено")
    return video_to_out(row)
app.mount("/uploads", StaticFiles(directory=str(UPLOAD_ROOT)), name="uploads")
