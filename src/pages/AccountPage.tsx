import { useEffect, useRef, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import type { UserBriefDto } from '../api/client'
import { fetchFollowers, fetchFollowing, uploadProfileAvatar, uploadProfileCover } from '../api/client'
import { siteAssets } from '../assets/siteAssets'
import { ContentSection } from '../components/ContentSection'
import { FilmCard } from '../components/FilmCard'
import { ProfileListModal } from '../components/ProfileListModal'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { useAuth } from '../context/AuthContext'

function SectionTitleWithChevron({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-3">
      {children}
      <img src={siteAssets.arrowRight} alt="" className="size-8 shrink-0 sm:size-9" aria-hidden />
    </span>
  )
}

type ListKind = 'followers' | 'following' | null

export function AccountPage() {
  const { user, loading, logout, refresh } = useAuth()
  const avatarInputRef = useRef<HTMLInputElement>(null)
  const coverInputRef = useRef<HTMLInputElement>(null)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [uploadingKind, setUploadingKind] = useState<null | 'avatar' | 'cover'>(null)
  const [listModal, setListModal] = useState<ListKind>(null)
  const [listItems, setListItems] = useState<UserBriefDto[]>([])
  const [listLoading, setListLoading] = useState(false)

  useEffect(() => {
    void refresh()
  }, [refresh])

  useEffect(() => {
    if (!listModal || !user) return
    setListLoading(true)
    const req = listModal === 'followers' ? fetchFollowers(user.id) : fetchFollowing(user.id)
    req.then(setListItems).finally(() => setListLoading(false))
  }, [listModal, user])

  async function onAvatarFile(f: File | undefined) {
    if (!f) return
    setUploadError(null)
    setUploadingKind('avatar')
    try {
      await uploadProfileAvatar(f)
      await refresh()
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : 'Не удалось загрузить аватар')
    } finally {
      setUploadingKind(null)
      if (avatarInputRef.current) avatarInputRef.current.value = ''
    }
  }

  async function onCoverFile(f: File | undefined) {
    if (!f) return
    setUploadError(null)
    setUploadingKind('cover')
    try {
      await uploadProfileCover(f)
      await refresh()
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : 'Не удалось загрузить фон')
    } finally {
      setUploadingKind(null)
      if (coverInputRef.current) coverInputRef.current.value = ''
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea]">
        Загрузка…
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  const title = user.display_name?.trim() || 'Пользователь'
  const subtitle = user.email ?? user.phone ?? 'Личный аккаунт'

  return (
    <div className="flex min-h-dvh flex-col bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea] antialiased">
      <SiteHeader variant="app" />

      <input
        ref={avatarInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/*"
        className="sr-only"
        aria-hidden
        onChange={(e) => void onAvatarFile(e.target.files?.[0])}
      />
      <input
        ref={coverInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/*"
        className="sr-only"
        aria-hidden
        onChange={(e) => void onCoverFile(e.target.files?.[0])}
      />

      <section className="relative">
        <div className="relative mx-auto max-w-[1920px]">
          <div
            className="relative min-h-[200px] bg-[#2a2a2e] bg-cover bg-center sm:min-h-[400px] lg:min-h-[551px]"
            style={user.cover_url ? { backgroundImage: `url(${user.cover_url})` } : undefined}
          >
            <button
              type="button"
              disabled={uploadingKind === 'cover'}
              onClick={() => coverInputRef.current?.click()}
              className="absolute right-4 top-4 flex h-14 items-center justify-center rounded-[31px] bg-[#141418]/90 px-6 backdrop-blur-sm sm:right-8 sm:top-8 sm:h-20 lg:right-16 xl:right-32 disabled:opacity-60"
            >
              <span className="font-['Montserrat',sans-serif] text-lg font-medium text-[#a1a1a6] sm:text-2xl">
                {uploadingKind === 'cover' ? 'Загрузка…' : 'Изменить фон'}
              </span>
            </button>
          </div>
          <div className="relative px-4 sm:px-8 lg:px-16 xl:px-32">
            <div className="flex flex-col gap-8 pb-8 pt-6 sm:flex-row sm:items-start sm:gap-10 lg:gap-16">
              <button
                type="button"
                disabled={uploadingKind === 'avatar'}
                onClick={() => avatarInputRef.current?.click()}
                className="-mt-16 shrink-0 cursor-pointer rounded-[40px] border-0 border-[#141418] bg-transparent p-0 text-left outline-none ring-[#f2a900] focus-visible:ring-2 sm:-mt-24 lg:-mt-32 disabled:opacity-60"
                aria-label="Загрузить аватар"
              >
                <img
                  src={user.avatar_url ?? siteAssets.accountAvatar}
                  alt=""
                  className="size-40 rounded-[40px] border-4 border-[#141418] object-cover sm:size-56 sm:rounded-[48px] lg:size-[284px] lg:rounded-[56px]"
                />
              </button>
              <div className="min-w-0 flex-1 pt-2">
                <h1 className="font-['Dela_Gothic_One',sans-serif] text-3xl text-[#eaeaea] sm:text-4xl lg:text-[48px]">
                  {title}
                </h1>
                <p className="mt-2 font-['Montserrat',sans-serif] text-xl text-[#9a9a9f] sm:text-2xl">
                  {subtitle}
                </p>
                {uploadError ? <p className="mt-2 text-sm text-red-300">{uploadError}</p> : null}
                <div className="mt-8 grid max-w-3xl grid-cols-3 gap-4 sm:mt-10 sm:gap-8">
                  <button
                    type="button"
                    onClick={() => setListModal('following')}
                    className="text-left transition hover:opacity-90"
                  >
                    <p className="font-['Montserrat',sans-serif] text-lg font-semibold text-[#eaeaea] sm:text-2xl">
                      Подписки
                    </p>
                    <p className="mt-2 font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-5xl">
                      {user.following_count}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setListModal('followers')}
                    className="text-left transition hover:opacity-90"
                  >
                    <p className="font-['Montserrat',sans-serif] text-lg font-semibold text-[#eaeaea] sm:text-2xl">
                      Подписчики
                    </p>
                    <p className="mt-2 font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-5xl">
                      {user.followers_count}
                    </p>
                  </button>
                  <Link
                    to="/account/videos"
                    className="block text-left transition hover:opacity-90"
                  >
                    <p className="font-['Montserrat',sans-serif] text-lg font-semibold text-[#eaeaea] sm:text-2xl">
                      Короткие метры
                    </p>
                    <p className="mt-2 font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-5xl">
                      {user.videos_count}
                    </p>
                  </Link>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:justify-end lg:flex-col lg:items-end">
                <Link
                  to="/upload"
                  className="flex h-14 min-w-[200px] items-center justify-center rounded-[31px] bg-[#f2a900] px-6 font-['Montserrat',sans-serif] text-xl font-semibold text-black sm:h-[68px] sm:text-2xl"
                >
                  Загрузить видео
                </Link>
                <Link
                  to="/account/videos"
                  className="flex h-14 min-w-[200px] items-center justify-center rounded-[31px] bg-[#2a2a2e] px-6 font-['Montserrat',sans-serif] text-xl font-medium text-[#eaeaea] sm:h-[68px] sm:text-2xl"
                >
                  Мои видео
                </Link>
                <button
                  type="button"
                  className="flex h-14 min-w-[200px] items-center justify-center rounded-[31px] bg-[#2a2a2e] px-6 font-['Montserrat',sans-serif] text-xl font-medium text-[#a1a1a6] sm:h-[68px] sm:text-2xl"
                >
                  Поделиться
                </button>
                <button
                  type="button"
                  className="flex size-14 items-center justify-center rounded-[31px] bg-[#2a2a2e] sm:size-[68px]"
                  aria-label="Редактировать профиль"
                >
                  <img src={siteAssets.editPencil} alt="" className="size-9 sm:size-11" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => logout()}
                  className="rounded-[31px] border border-[#2a2a2e] px-6 py-3 font-['Montserrat',sans-serif] text-lg text-[#a1a1a6] hover:border-[#a1a1a6] hover:text-[#eaeaea] sm:text-xl"
                >
                  Выйти
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full leading-none">
          <img src={siteAssets.dividerBar} alt="" className="block h-auto w-full" aria-hidden />
        </div>
      </section>

      <ProfileListModal
        title={listModal === 'followers' ? 'Подписчики' : 'Подписки'}
        open={listModal !== null}
        loading={listLoading}
        items={listItems}
        onClose={() => setListModal(null)}
      />

      <main className="flex-1">
        <ContentSection title={<SectionTitleWithChevron>Мои ролики</SectionTitleWithChevron>}>
          <p className="text-lg text-[#a1a1a6] lg:col-span-2">
            Редактирование названий и описаний — на странице{' '}
            <Link to="/account/videos" className="text-[#f2a900] underline underline-offset-2">
              «Мои видео»
            </Link>
            .
          </p>
        </ContentSection>
        <ContentSection title={<SectionTitleWithChevron>Просмотры и оценки</SectionTitleWithChevron>}>
          <FilmCard
            imageSrc={siteAssets.cardClip}
            title="Глазик"
            rating="9.2"
            ratingStyle="gold"
            to="/film/glazik"
          />
          <FilmCard
            imageSrc={siteAssets.cardShow}
            title="Рисуночки"
            rating="6.8"
            ratingStyle="muted"
            to="/film/risunochnki"
          />
        </ContentSection>
        <ContentSection title={<SectionTitleWithChevron>Буду смотреть</SectionTitleWithChevron>}>
          <FilmCard
            imageSrc={siteAssets.cardClip}
            title="Глазик"
            rating="9.2"
            ratingStyle="gold"
            to="/film/glazik"
          />
          <FilmCard
            imageSrc={siteAssets.cardShow}
            title="Рисуночки"
            rating="6.8"
            ratingStyle="muted"
            to="/film/risunochnki"
          />
        </ContentSection>
      </main>
      <SiteFooter />
    </div>
  )
}
