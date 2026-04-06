import { useEffect, useMemo, useState } from 'react'
import { fetchVideos, type VideoDto } from '../api/client'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { VideoCatalogCard } from '../components/VideoCatalogCard'
import { SITE_GENRES } from './SectionsPage'

export function GenreDramaPage() {
  const [videos, setVideos] = useState<VideoDto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedGenre, setSelectedGenre] = useState('Драма')
  const [yearFilter, setYearFilter] = useState<'all' | '2020+' | '2010+' | '2000+'>('all')
  const [sortBy, setSortBy] = useState<'new' | 'old' | 'title'>('new')

  useEffect(() => {
    fetchVideos()
      .then(setVideos)
      .catch((e: unknown) => {
        setError(e instanceof Error ? e.message : 'Не удалось загрузить ролики')
      })
      .finally(() => setLoading(false))
  }, [])

  const filteredVideos = useMemo(() => {
    const byGenre = videos.filter(
      (v) => v.genre && v.genre.toLowerCase() === selectedGenre.toLowerCase(),
    )
    const byYear = byGenre.filter((v) => {
      const year = v.year_created
      if (yearFilter === 'all') return true
      if (!year) return false
      if (yearFilter === '2020+') return year >= 2020
      if (yearFilter === '2010+') return year >= 2010
      return year >= 2000
    })
    const list = [...byYear]
    if (sortBy === 'title') {
      list.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
    } else if (sortBy === 'old') {
      list.sort((a, b) => {
        const ay = a.year_created ?? 0
        const by = b.year_created ?? 0
        return ay - by
      })
    } else {
      list.sort((a, b) => {
        const ad = a.created_at ? Date.parse(a.created_at) : 0
        const bd = b.created_at ? Date.parse(b.created_at) : 0
        return bd - ad
      })
    }
    return list
  }, [videos, selectedGenre, yearFilter, sortBy])

  return (
    <div className="flex min-h-dvh flex-col bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea] antialiased">
      <SiteHeader variant="app" />

      <div className="flex flex-1 flex-col lg:flex-row">
        <aside className="w-full shrink-0 bg-[#0f0f12] px-6 py-8 lg:w-[492px] lg:min-h-[calc(100dvh-1px)]">
          <div className="mx-auto flex max-w-[396px] flex-col gap-8">
            <div className="w-full max-w-[396px]">
              <p className="mb-3 font-['Montserrat',sans-serif] text-xl font-medium text-[#eaeaea] sm:text-2xl">
                Жанры
              </p>
              <div className="grid grid-cols-1 gap-2">
                {SITE_GENRES.map((g) => (
                  <button
                    key={g.title}
                    type="button"
                    onClick={() => setSelectedGenre(g.title)}
                    className={`rounded-[20px] px-4 py-3 text-left text-lg transition sm:text-xl ${
                      selectedGenre === g.title
                        ? 'bg-[#f2a900] font-semibold text-black'
                        : 'bg-[#2a2a2e] text-[#eaeaea] hover:bg-[#34343a]'
                    }`}
                  >
                    {g.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full max-w-[396px]">
              <p className="mb-3 font-['Montserrat',sans-serif] text-xl font-medium text-[#eaeaea] sm:text-2xl">
                Годы
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'all', label: 'Все годы' },
                  { id: '2020+', label: '2020+' },
                  { id: '2010+', label: '2010+' },
                  { id: '2000+', label: '2000+' },
                ].map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => setYearFilter(o.id as typeof yearFilter)}
                    className={`rounded-[18px] px-3 py-2 text-left text-base transition sm:text-lg ${
                      yearFilter === o.id
                        ? 'bg-[#f2a900] font-semibold text-black'
                        : 'bg-[#2a2a2e] text-[#eaeaea] hover:bg-[#34343a]'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full max-w-[396px] rounded-[24px] bg-[#2a2a2e] px-4 py-4">
              <p className="text-lg text-[#eaeaea] sm:text-xl">Формат</p>
              <p className="mt-1 text-[#a1a1a6]">Короткий метр</p>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-[1024px] flex-col gap-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <h1 className="font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-4xl lg:text-[48px]">
                {selectedGenre}
              </h1>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSortBy('new')}
                  className={`rounded-[18px] px-4 py-2 ${
                    sortBy === 'new'
                      ? 'bg-[#f2a900] font-semibold text-black'
                      : 'bg-[#2a2a2e] text-[#eaeaea]'
                  }`}
                >
                  Новые
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy('old')}
                  className={`rounded-[18px] px-4 py-2 ${
                    sortBy === 'old'
                      ? 'bg-[#f2a900] font-semibold text-black'
                      : 'bg-[#2a2a2e] text-[#eaeaea]'
                  }`}
                >
                  Старые
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy('title')}
                  className={`rounded-[18px] px-4 py-2 ${
                    sortBy === 'title'
                      ? 'bg-[#f2a900] font-semibold text-black'
                      : 'bg-[#2a2a2e] text-[#eaeaea]'
                  }`}
                >
                  По названию
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {loading ? (
                <p className="text-lg text-[#a1a1a6]">Загрузка роликов…</p>
              ) : error ? (
                <p className="text-lg text-red-300">{error}</p>
              ) : filteredVideos.length === 0 ? (
                <p className="text-lg text-[#a1a1a6]">
                  По текущим фильтрам ролики не найдены.
                </p>
              ) : (
                filteredVideos.map((v) => <VideoCatalogCard key={v.id} video={v} />)
              )}
            </div>
          </div>
        </main>
      </div>

      <SiteFooter />
    </div>
  )
}
