import { useEffect, useMemo, useState } from 'react'
import { fetchVideos, type VideoDto } from '../api/client'
import { siteAssets } from '../assets/siteAssets'
import { ContentSection } from '../components/ContentSection'
import { GenreRow } from '../components/GenreRow'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { VideoCatalogCard } from '../components/VideoCatalogCard'

const sectionTabs = ['Жанры', 'Годы', 'Рейтинг', 'Направления'] as const

export const SITE_GENRES = [
  {
    title: 'Романтика',
    image: siteAssets.genreRomance,
    total: '12 метров',
    progress: '2 из 12 метров',
  },
  {
    title: 'Драма',
    image: siteAssets.genreDrama,
    total: '21 метров',
    progress: '2 из 21 метров',
  },
  {
    title: 'Триллер',
    image: siteAssets.genreThriller,
    total: '8 метров',
    progress: '5 из 8 метров',
  },
  {
    title: 'Комедия',
    image: siteAssets.genreComedy,
    total: '11 метров',
    progress: '5 из 11 метров',
  },
  {
    title: 'Ужасы',
    image: siteAssets.genreHorror,
    total: '5 метров',
    progress: '1 из 5 метров',
  },
] as const

export function SectionsPage() {
  const [tab, setTab] = useState<(typeof sectionTabs)[number]>('Жанры')
  const [activeGenre, setActiveGenre] = useState<string>(SITE_GENRES[0].title)
  const [videos, setVideos] = useState<VideoDto[]>([])
  const [videosLoading, setVideosLoading] = useState(true)
  const [videosError, setVideosError] = useState<string | null>(null)

  useEffect(() => {
    fetchVideos()
      .then(setVideos)
      .catch((e: unknown) => {
        setVideosError(e instanceof Error ? e.message : 'Не удалось загрузить ролики')
      })
      .finally(() => setVideosLoading(false))
  }, [])

  const genreStats = useMemo(() => {
    const map = new Map<string, number>()
    for (const g of SITE_GENRES) map.set(g.title, 0)
    for (const v of videos) {
      if (!v.genre) continue
      const match = SITE_GENRES.find((g) => g.title.toLowerCase() === v.genre!.toLowerCase())
      if (match) map.set(match.title, (map.get(match.title) ?? 0) + 1)
    }
    return map
  }, [videos])

  const activeGenreVideos = useMemo(
    () =>
      videos.filter(
        (v) => v.genre && v.genre.toLowerCase() === activeGenre.toLowerCase(),
      ),
    [videos, activeGenre],
  )

  return (
    <div className="flex min-h-dvh flex-col bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea] antialiased">
      <SiteHeader variant="app" />

      <main className="flex-1">
        <section className="mx-auto max-w-[1920px] px-4 py-8 sm:px-8 lg:px-16 xl:px-32">
          <h1 className="font-['Dela_Gothic_One',sans-serif] text-3xl text-[#eaeaea] sm:text-4xl lg:text-[48px]">
            Разделы
          </h1>
          <div className="mt-6 flex flex-wrap gap-6 sm:gap-10">
            {sectionTabs.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`font-['Montserrat',sans-serif] text-2xl font-semibold sm:text-3xl ${
                  tab === t ? 'text-[#eaeaea]' : 'text-[#a1a1a6]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {tab === 'Жанры' ? (
            <div className="mt-10">
              <div className="mb-6 hidden items-center justify-between gap-8 lg:flex">
                <div className="w-[376px] shrink-0" />
                <div className="min-w-0 flex-1" />
                <p className="w-48 shrink-0 text-right font-['Montserrat',sans-serif] text-3xl font-semibold text-[#eaeaea]">
                  Пройдено
                </p>
              </div>
              <div className="space-y-0">
                {SITE_GENRES.map((g) => (
                  <GenreRow
                    key={g.title}
                    imageSrc={g.image}
                    title={g.title}
                    totalLabel={`${genreStats.get(g.title) ?? 0} роликов`}
                    progressLabel={activeGenre === g.title ? 'Выбран жанр' : 'Нажмите для выбора'}
                    active={activeGenre === g.title}
                    onClick={() => setActiveGenre(g.title)}
                  />
                ))}
              </div>
            </div>
          ) : (
            <p className="mt-10 text-xl text-[#a1a1a6] sm:text-2xl">
              Раздел в разработке.
            </p>
          )}
        </section>

        <ContentSection
          title={
            <span className="inline-flex items-center gap-3">
              Новые в жанре: {activeGenre}
              <img
                src={siteAssets.arrowRight}
                alt=""
                className="size-8 shrink-0 sm:size-9"
                aria-hidden
              />
            </span>
          }
        >
          {videosLoading ? (
            <p className="text-lg text-[#a1a1a6] lg:col-span-2">Загрузка роликов…</p>
          ) : videosError ? (
            <p className="text-lg text-red-300 lg:col-span-2">{videosError}</p>
          ) : activeGenreVideos.length === 0 ? (
            <p className="text-lg text-[#a1a1a6] lg:col-span-2">
              Пока нет загруженных роликов в жанре «{activeGenre}».
            </p>
          ) : (
            activeGenreVideos.slice(0, 6).map((v) => <VideoCatalogCard key={v.id} video={v} />)
          )}
        </ContentSection>
      </main>
      <SiteFooter />
    </div>
  )
}
