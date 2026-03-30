import { useState } from 'react'
import { siteAssets } from '../assets/siteAssets'
import { ContentSection } from '../components/ContentSection'
import { FilmCard } from '../components/FilmCard'
import { GenreRow } from '../components/GenreRow'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

const sectionTabs = ['Жанры', 'Годы', 'Рейтинг', 'Направления'] as const

const genres = [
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
                {genres.map((g) => (
                  <GenreRow
                    key={g.title}
                    imageSrc={g.image}
                    title={g.title}
                    totalLabel={g.total}
                    progressLabel={g.progress}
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
              Лучшее
              <img
                src={siteAssets.arrowRight}
                alt=""
                className="size-8 shrink-0 sm:size-9"
                aria-hidden
              />
            </span>
          }
        >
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
