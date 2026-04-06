import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { uploadVideo } from '../api/client'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { useAuth } from '../context/AuthContext'
import { SITE_GENRES } from './SectionsPage'

export function UploadVideoPage() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [genre, setGenre] = useState('')
  const [yearCreated, setYearCreated] = useState('')
  const [tags, setTags] = useState('')
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [posterFile, setPosterFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#141418] text-[#eaeaea]">
        Загрузка…
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (!videoFile || !posterFile) {
      setError('Выберите видеофайл и изображение заставки')
      return
    }
    setPending(true)
    try {
      const yearRaw = yearCreated.trim()
      if (yearRaw) {
        const n = Number(yearRaw)
        if (!Number.isInteger(n) || n < 1888 || n > 2100) {
          throw new Error('Год создания: целое число от 1888 до 2100')
        }
      }
      const fd = new FormData()
      fd.append('title', title.trim())
      if (description.trim()) fd.append('description', description.trim())
      if (genre.trim()) fd.append('genre', genre.trim())
      if (yearRaw) fd.append('year_created', yearRaw)
      if (tags.trim()) fd.append('tags', tags.trim())
      fd.append('video', videoFile)
      fd.append('poster', posterFile)
      const created = await uploadVideo(fd)
      navigate(`/watch/${created.id}`, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось загрузить')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea] antialiased">
      <SiteHeader variant="app" />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10 sm:px-8">
        <h1 className="font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-4xl">
          Загрузить видео
        </h1>
        <p className="mt-2 text-[#a1a1a6]">
          Видео: mp4, webm, mov, mkv. Заставка: jpg, png, webp.
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-6">
          <div>
            <label htmlFor="vt" className="mb-2 block text-sm text-[#a1a1a6]">
              Название
            </label>
            <input
              id="vt"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              maxLength={200}
              className="w-full rounded-[20px] border border-transparent bg-[#2a2a2e] px-4 py-3 text-lg outline-none ring-[#f2a900] focus:ring-2"
              placeholder="Название ролика"
            />
          </div>
          <div>
            <label htmlFor="vd" className="mb-2 block text-sm text-[#a1a1a6]">
              Описание (необязательно)
            </label>
            <textarea
              id="vd"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              maxLength={2000}
              className="w-full resize-y rounded-[20px] border border-transparent bg-[#2a2a2e] px-4 py-3 text-lg outline-none ring-[#f2a900] focus:ring-2"
              placeholder="Краткое описание"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="vg" className="mb-2 block text-sm text-[#a1a1a6]">
                Жанр (необязательно)
              </label>
              <select
                id="vg"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full rounded-[20px] border border-transparent bg-[#2a2a2e] px-4 py-3 text-lg outline-none ring-[#f2a900] focus:ring-2"
              >
                <option value="">Выберите жанр</option>
                {SITE_GENRES.map((g) => (
                  <option key={g.title} value={g.title}>
                    {g.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="vy" className="mb-2 block text-sm text-[#a1a1a6]">
                Год создания (необязательно)
              </label>
              <input
                id="vy"
                value={yearCreated}
                onChange={(e) => setYearCreated(e.target.value)}
                inputMode="numeric"
                pattern="[0-9]*"
                className="w-full rounded-[20px] border border-transparent bg-[#2a2a2e] px-4 py-3 text-lg outline-none ring-[#f2a900] focus:ring-2"
                placeholder="Например: 2025"
              />
            </div>
          </div>
          <div>
            <label htmlFor="vtags" className="mb-2 block text-sm text-[#a1a1a6]">
              Теги (необязательно)
            </label>
            <input
              id="vtags"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              maxLength={500}
              className="w-full rounded-[20px] border border-transparent bg-[#2a2a2e] px-4 py-3 text-lg outline-none ring-[#f2a900] focus:ring-2"
              placeholder="Через запятую: короткометражка, фестиваль"
            />
          </div>
          <div>
            <label htmlFor="vf" className="mb-2 block text-sm text-[#a1a1a6]">
              Видеофайл
            </label>
            <input
              id="vf"
              type="file"
              accept=".mp4,.webm,.mov,.mkv,video/*"
              required
              onChange={(e) => setVideoFile(e.target.files?.[0] ?? null)}
              className="w-full text-sm text-[#a1a1a6] file:mr-4 file:rounded-xl file:border-0 file:bg-[#2a2a2e] file:px-4 file:py-2 file:text-[#eaeaea]"
            />
          </div>
          <div>
            <label htmlFor="pf" className="mb-2 block text-sm text-[#a1a1a6]">
              Заставка (постер)
            </label>
            <input
              id="pf"
              type="file"
              accept=".jpg,.jpeg,.png,.webp,image/*"
              required
              onChange={(e) => setPosterFile(e.target.files?.[0] ?? null)}
              className="w-full text-sm text-[#a1a1a6] file:mr-4 file:rounded-xl file:border-0 file:bg-[#2a2a2e] file:px-4 file:py-2 file:text-[#eaeaea]"
            />
          </div>

          {error ? (
            <p className="rounded-xl bg-red-950/50 px-3 py-2 text-sm text-red-200">{error}</p>
          ) : null}

          <div className="flex flex-wrap gap-4">
            <button
              type="submit"
              disabled={pending}
              className="rounded-[25px] px-8 py-4 font-semibold text-black transition disabled:opacity-60"
              style={{
                backgroundImage:
                  'linear-gradient(122.15deg, rgb(242, 169, 0) 89.1%, rgb(255, 251, 212) 6.94%, rgb(242, 169, 0) 103%)',
              }}
            >
              {pending ? 'Загрузка…' : 'Опубликовать'}
            </button>
            <Link
              to="/account"
              className="rounded-[25px] border border-[#2a2a2e] px-8 py-4 text-[#a1a1a6] hover:border-[#a1a1a6] hover:text-[#eaeaea]"
            >
              Отмена
            </Link>
          </div>
        </form>
      </main>

      <SiteFooter />
    </div>
  )
}
