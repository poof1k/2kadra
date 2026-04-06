import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import type { VideoDto } from '../api/client'
import { fetchMyVideos, patchVideo } from '../api/client'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { useAuth } from '../context/AuthContext'

function EditableVideoCard({ video, onSaved }: { video: VideoDto; onSaved: (v: VideoDto) => void }) {
  const [title, setTitle] = useState(video.title)
  const [description, setDescription] = useState(video.description ?? '')
  const [genre, setGenre] = useState(video.genre ?? '')
  const [yearCreated, setYearCreated] = useState(video.year_created ? String(video.year_created) : '')
  const [tags, setTags] = useState(video.tags ?? '')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setTitle(video.title)
    setDescription(video.description ?? '')
    setGenre(video.genre ?? '')
    setYearCreated(video.year_created ? String(video.year_created) : '')
    setTags(video.tags ?? '')
  }, [video.id, video.title, video.description, video.genre, video.year_created, video.tags])
  const [error, setError] = useState<string | null>(null)
  const [msg, setMsg] = useState<string | null>(null)

  async function save() {
    setError(null)
    setMsg(null)
    const body: {
      title?: string
      description?: string | null
      genre?: string | null
      year_created?: number | null
      tags?: string | null
    } = {}
    if (title.trim() !== video.title) body.title = title.trim()
    const descTrim = description.trim()
    const prevDesc = video.description ?? ''
    if (descTrim !== prevDesc) body.description = descTrim || null
    const genreTrim = genre.trim()
    const prevGenre = video.genre ?? ''
    if (genreTrim !== prevGenre) body.genre = genreTrim || null
    const tagsTrim = tags.trim()
    const prevTags = video.tags ?? ''
    if (tagsTrim !== prevTags) body.tags = tagsTrim || null
    const yearTrim = yearCreated.trim()
    const prevYear = video.year_created ? String(video.year_created) : ''
    if (yearTrim !== prevYear) {
      if (yearTrim === '') {
        body.year_created = null
      } else {
        const yearNum = Number(yearTrim)
        if (!Number.isInteger(yearNum) || yearNum < 1888 || yearNum > 2100) {
          setError('Год создания: целое число от 1888 до 2100')
          return
        }
        body.year_created = yearNum
      }
    }
    if (Object.keys(body).length === 0) {
      setMsg('Нет изменений')
      return
    }
    setSaving(true)
    try {
      const updated = await patchVideo(video.id, body)
      onSaved(updated)
      setTitle(updated.title)
      setDescription(updated.description ?? '')
      setGenre(updated.genre ?? '')
      setYearCreated(updated.year_created ? String(updated.year_created) : '')
      setTags(updated.tags ?? '')
      setMsg('Сохранено')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка')
    } finally {
      setSaving(false)
    }
  }

  return (
    <article className="overflow-hidden rounded-[24px] bg-[#0f0f12] ring-1 ring-[#2a2a2e] sm:rounded-[30px]">
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:gap-6 sm:p-6">
        <Link
          to={`/watch/${video.id}`}
          className="relative aspect-video w-full shrink-0 overflow-hidden rounded-2xl bg-[#2a2a2e] sm:w-64 lg:w-80"
        >
          <img src={video.poster_url} alt="" className="size-full object-cover" loading="lazy" />
        </Link>
        <div className="min-w-0 flex-1 space-y-3">
          <label className="block">
            <span className="mb-1 block text-sm text-[#a1a1a6]">Название</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={200}
              className="w-full rounded-[16px] border border-transparent bg-[#2a2a2e] px-3 py-2 font-['Montserrat',sans-serif] text-[#eaeaea] outline-none ring-[#f2a900] focus:ring-2"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-[#a1a1a6]">Описание</span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              maxLength={2000}
              className="w-full resize-y rounded-[16px] border border-transparent bg-[#2a2a2e] px-3 py-2 font-['Montserrat',sans-serif] text-[#eaeaea] outline-none ring-[#f2a900] focus:ring-2"
            />
          </label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm text-[#a1a1a6]">Жанр</span>
              <input
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                maxLength={120}
                className="w-full rounded-[16px] border border-transparent bg-[#2a2a2e] px-3 py-2 font-['Montserrat',sans-serif] text-[#eaeaea] outline-none ring-[#f2a900] focus:ring-2"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-[#a1a1a6]">Год создания</span>
              <input
                value={yearCreated}
                onChange={(e) => setYearCreated(e.target.value)}
                inputMode="numeric"
                pattern="[0-9]*"
                className="w-full rounded-[16px] border border-transparent bg-[#2a2a2e] px-3 py-2 font-['Montserrat',sans-serif] text-[#eaeaea] outline-none ring-[#f2a900] focus:ring-2"
              />
            </label>
          </div>
          <label className="block">
            <span className="mb-1 block text-sm text-[#a1a1a6]">Теги</span>
            <input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              maxLength={500}
              className="w-full rounded-[16px] border border-transparent bg-[#2a2a2e] px-3 py-2 font-['Montserrat',sans-serif] text-[#eaeaea] outline-none ring-[#f2a900] focus:ring-2"
            />
          </label>
          {error ? <p className="text-sm text-red-300">{error}</p> : null}
          {msg ? <p className="text-sm text-[#a1a1a6]">{msg}</p> : null}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={saving}
              onClick={() => void save()}
              className="rounded-[20px] px-6 py-2 font-semibold text-black transition disabled:opacity-60"
              style={{
                backgroundImage:
                  'linear-gradient(122.15deg, rgb(242, 169, 0) 89.1%, rgb(255, 251, 212) 6.94%, rgb(242, 169, 0) 103%)',
              }}
            >
              {saving ? 'Сохранение…' : 'Сохранить'}
            </button>
            <Link
              to={`/watch/${video.id}`}
              className="rounded-[20px] border border-[#2a2a2e] px-6 py-2 text-[#a1a1a6] hover:border-[#a1a1a6] hover:text-[#eaeaea]"
            >
              Открыть просмотр
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

export function MyVideosPage() {
  const { user, loading } = useAuth()
  const [videos, setVideos] = useState<VideoDto[]>([])
  const [loadError, setLoadError] = useState<string | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!user) return
    fetchMyVideos()
      .then(setVideos)
      .catch((e) => setLoadError(e instanceof Error ? e.message : 'Не удалось загрузить'))
      .finally(() => setReady(true))
  }, [user])

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#141418] text-[#eaeaea]">Загрузка…</div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea] antialiased">
      <SiteHeader variant="app" />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-8 lg:py-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-4xl">Мои видео</h1>
          <Link
            to="/account"
            className="text-[#a1a1a6] underline-offset-2 hover:text-[#eaeaea] hover:underline"
          >
            ← Профиль
          </Link>
        </div>
        {!ready ? (
          <p className="text-[#a1a1a6]">Загрузка списка…</p>
        ) : loadError ? (
          <p className="text-red-300">{loadError}</p>
        ) : videos.length === 0 ? (
          <p className="text-lg text-[#a1a1a6]">
            У вас пока нет роликов.{' '}
            <Link to="/upload" className="text-[#f2a900] underline underline-offset-2">
              Загрузить видео
            </Link>
          </p>
        ) : (
          <div className="flex flex-col gap-6">
            {videos.map((v) => (
              <EditableVideoCard
                key={v.id}
                video={v}
                onSaved={(updated) =>
                  setVideos((list) => list.map((x) => (x.id === updated.id ? updated : x)))
                }
              />
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  )
}
