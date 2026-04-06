import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { VideoDto } from '../api/client'
import { fetchVideo } from '../api/client'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { VideoPlayer } from '../components/VideoPlayer'

export function WatchPage() {
  const { videoId } = useParams<{ videoId: string }>()
  const [video, setVideo] = useState<VideoDto | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const id = Number(videoId)
    if (!Number.isFinite(id)) {
      setError('Некорректная ссылка')
      setLoading(false)
      return
    }
    fetchVideo(id)
      .then(setVideo)
      .catch((e: unknown) => {
        setError(e instanceof Error ? e.message : 'Видео не найдено')
      })
      .finally(() => setLoading(false))
  }, [videoId])

  return (
    <div className="flex min-h-dvh flex-col bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea] antialiased">
      <SiteHeader variant="app" />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-8 lg:py-12">
        {loading ? (
          <p className="text-center text-[#a1a1a6]">Загрузка…</p>
        ) : error || !video ? (
          <div className="rounded-2xl border border-[#2a2a2e] bg-[#0f0f12] p-8 text-center">
            <p className="text-lg text-red-200">{error ?? 'Видео не найдено'}</p>
            <Link
              to="/"
              className="mt-4 inline-block font-medium text-[#f2a900] underline underline-offset-2"
            >
              На главную
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <h1 className="font-['Dela_Gothic_One',sans-serif] text-2xl sm:text-4xl lg:text-[48px]">
                {video.title}
              </h1>
              <Link
                to="/"
                className="text-[#a1a1a6] hover:text-[#eaeaea]"
              >
                ← Назад
              </Link>
            </div>
            <VideoPlayer
              src={video.video_url}
              poster={video.poster_url}
              className="w-full"
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {video.genre ? (
                <span className="rounded-full bg-[#2a2a2e] px-3 py-1 text-sm text-[#eaeaea]">
                  Жанр: {video.genre}
                </span>
              ) : null}
              {video.year_created ? (
                <span className="rounded-full bg-[#2a2a2e] px-3 py-1 text-sm text-[#eaeaea]">
                  Год: {video.year_created}
                </span>
              ) : null}
              {video.tags ? (
                <span className="rounded-full bg-[#2a2a2e] px-3 py-1 text-sm text-[#a1a1a6]">
                  Теги: {video.tags}
                </span>
              ) : null}
            </div>
            {video.description ? (
              <p className="mt-8 text-lg leading-relaxed text-[#a1a1a6] sm:text-xl">
                {video.description}
              </p>
            ) : null}
            <p className="mt-6">
              <Link
                to={`/u/${video.owner_id}`}
                className="font-medium text-[#f2a900] underline underline-offset-2 hover:text-[#ffd35c]"
              >
                Профиль автора
              </Link>
            </p>
          </>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}
