import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import type { UserBriefDto, UserProfileDto } from '../api/client'
import {
  fetchFollowers,
  fetchFollowing,
  fetchUserProfile,
  followUser,
  unfollowUser,
} from '../api/client'
import { ProfileListModal } from '../components/ProfileListModal'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { useAuth } from '../context/AuthContext'
import { siteAssets } from '../assets/siteAssets'

type ListKind = 'followers' | 'following' | null

export function UserProfilePage() {
  const { userId: userIdParam } = useParams<{ userId: string }>()
  const { user: me, loading: authLoading } = useAuth()
  const userId = Number(userIdParam)

  const [profile, setProfile] = useState<UserProfileDto | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [followBusy, setFollowBusy] = useState(false)
  const [listModal, setListModal] = useState<ListKind>(null)
  const [listItems, setListItems] = useState<UserBriefDto[]>([])
  const [listLoading, setListLoading] = useState(false)

  useEffect(() => {
    if (!Number.isFinite(userId)) {
      setError('Некорректная ссылка')
      return
    }
    fetchUserProfile(userId)
      .then(setProfile)
      .catch((e) => setError(e instanceof Error ? e.message : 'Профиль не найден'))
  }, [userId])

  useEffect(() => {
    if (!listModal || !Number.isFinite(userId)) return
    setListLoading(true)
    const req = listModal === 'followers' ? fetchFollowers(userId) : fetchFollowing(userId)
    req.then(setListItems).finally(() => setListLoading(false))
  }, [listModal, userId])

  if (!Number.isFinite(userId)) {
    return <Navigate to="/" replace />
  }

  if (me?.id === userId) {
    return <Navigate to="/account" replace />
  }

  if (authLoading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#141418] text-[#eaeaea]">Загрузка…</div>
    )
  }

  const title = profile?.display_name?.trim() || `Автор #${userId}`

  async function toggleFollow() {
    if (!me || !profile) return
    setFollowBusy(true)
    try {
      const next =
        profile.is_following === true ? await unfollowUser(userId) : await followUser(userId)
      setProfile(next)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка')
    } finally {
      setFollowBusy(false)
    }
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea] antialiased">
      <SiteHeader variant="app" />

      {error && !profile ? (
        <main className="mx-auto max-w-2xl flex-1 px-4 py-16 text-center">
          <p className="text-lg text-red-300">{error}</p>
          <Link to="/" className="mt-4 inline-block text-[#f2a900] underline">
            На главную
          </Link>
        </main>
      ) : profile ? (
        <>
          <section className="relative">
            <div className="relative mx-auto max-w-[1920px]">
              <div
                className="relative min-h-[200px] bg-[#2a2a2e] bg-cover bg-center sm:min-h-[400px] lg:min-h-[551px]"
                style={
                  profile.cover_url
                    ? { backgroundImage: `url(${profile.cover_url})` }
                    : undefined
                }
              />
              <div className="relative px-4 sm:px-8 lg:px-16 xl:px-32">
                <div className="flex flex-col gap-8 pb-8 pt-6 sm:flex-row sm:items-start sm:gap-10 lg:gap-16">
                  <img
                    src={profile.avatar_url ?? siteAssets.accountAvatar}
                    alt=""
                    className="-mt-16 size-40 shrink-0 rounded-[40px] border-4 border-[#141418] object-cover sm:-mt-24 sm:size-56 sm:rounded-[48px] lg:-mt-32 lg:size-[284px] lg:rounded-[56px]"
                  />
                  <div className="min-w-0 flex-1 pt-2">
                    <h1 className="font-['Dela_Gothic_One',sans-serif] text-3xl text-[#eaeaea] sm:text-4xl lg:text-[48px]">
                      {title}
                    </h1>
                    <div className="mt-6 grid max-w-3xl grid-cols-3 gap-4 sm:mt-10 sm:gap-8">
                      <button
                        type="button"
                        onClick={() => setListModal('following')}
                        className="text-left transition hover:opacity-90"
                      >
                        <p className="font-['Montserrat',sans-serif] text-lg font-semibold text-[#eaeaea] sm:text-2xl">
                          Подписки
                        </p>
                        <p className="mt-2 font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-5xl">
                          {profile.following_count}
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
                          {profile.followers_count}
                        </p>
                      </button>
                      <div>
                        <p className="font-['Montserrat',sans-serif] text-lg font-semibold text-[#eaeaea] sm:text-2xl">
                          Короткие метры
                        </p>
                        <p className="mt-2 font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-5xl">
                          {profile.videos_count}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 sm:justify-end lg:flex-col lg:items-end">
                    {me && profile.is_following !== null ? (
                      <button
                        type="button"
                        disabled={followBusy}
                        onClick={() => void toggleFollow()}
                        className="flex h-14 min-w-[200px] items-center justify-center rounded-[31px] px-6 font-['Montserrat',sans-serif] text-xl font-semibold transition disabled:opacity-60 sm:h-[68px] sm:text-2xl"
                        style={
                          profile.is_following
                            ? { background: '#2a2a2e', color: '#eaeaea' }
                            : {
                                backgroundImage:
                                  'linear-gradient(122.15deg, rgb(242, 169, 0) 89.1%, rgb(255, 251, 212) 6.94%, rgb(242, 169, 0) 103%)',
                                color: '#000',
                              }
                        }
                      >
                        {followBusy ? '…' : profile.is_following ? 'Отписаться' : 'Подписаться'}
                      </button>
                    ) : !me ? (
                      <Link
                        to="/login"
                        className="flex h-14 min-w-[200px] items-center justify-center rounded-[31px] bg-[#f2a900] px-6 font-['Montserrat',sans-serif] text-xl font-semibold text-black sm:h-[68px] sm:text-2xl"
                      >
                        Войти, чтобы подписаться
                      </Link>
                    ) : null}
                    <Link
                      to="/"
                      className="rounded-[31px] border border-[#2a2a2e] px-6 py-3 text-[#a1a1a6] hover:border-[#a1a1a6] hover:text-[#eaeaea]"
                    >
                      На главную
                    </Link>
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
        </>
      ) : (
        <main className="flex flex-1 items-center justify-center px-4 text-[#a1a1a6]">Загрузка профиля…</main>
      )}

      <SiteFooter />
    </div>
  )
}
