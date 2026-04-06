from pydantic import BaseModel, EmailStr, Field, field_validator
class RegisterEmail(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    display_name: str | None = Field(default=None, max_length=120)
class RegisterPhone(BaseModel):
    phone: str = Field(min_length=10, max_length=32)
    password: str = Field(min_length=8, max_length=128)
    display_name: str | None = Field(default=None, max_length=120)
class LoginBody(BaseModel):
    identifier: str = Field(min_length=3, max_length=320)
    password: str = Field(min_length=1, max_length=128)
class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
class UserPublic(BaseModel):
    id: int
    email: str | None
    phone: str | None
    display_name: str | None
    avatar_url: str | None = None
    cover_url: str | None = None
    following_count: int = 0
    followers_count: int = 0
    videos_count: int = 0
    model_config = {"from_attributes": True}
class UserBrief(BaseModel):
    id: int
    display_name: str | None
    avatar_url: str | None = None
class UserProfileOut(BaseModel):
    id: int
    display_name: str | None
    avatar_url: str | None = None
    cover_url: str | None = None
    following_count: int
    followers_count: int
    videos_count: int
    is_following: bool | None = None
class VideoOut(BaseModel):
    id: int
    owner_id: int
    title: str
    description: str | None
    genre: str | None = None
    year_created: int | None = None
    tags: str | None = None
    video_url: str
    poster_url: str
    created_at: str | None = None
    model_config = {"from_attributes": True}
class VideoUpdate(BaseModel):
    title: str | None = Field(default=None, max_length=200)
    description: str | None = None
    genre: str | None = Field(default=None, max_length=120)
    year_created: int | None = None
    tags: str | None = None

    @field_validator("title")
    @classmethod
    def strip_title(cls, v: str | None) -> str | None:
        if v is None:
            return None
        s = v.strip()
        return s if s else None

    @field_validator("description")
    @classmethod
    def strip_description(cls, v: str | None) -> str | None:
        if v is None:
            return None
        s = v.strip()
        return s if s else None

    @field_validator("genre")
    @classmethod
    def strip_genre(cls, v: str | None) -> str | None:
        if v is None:
            return None
        s = v.strip()
        return s if s else None

    @field_validator("tags")
    @classmethod
    def strip_tags(cls, v: str | None) -> str | None:
        if v is None:
            return None
        s = v.strip()
        return s if s else None
