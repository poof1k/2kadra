import { useState } from 'react'
import { siteAssets } from '../assets/siteAssets'
import { ContentSection } from '../components/ContentSection'
import { FilmCard } from '../components/FilmCard'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

const overviewTabs = [
  'Описание',
  'Оценки',
  'Рецензии',
  'Изображения',
  'Саундтеки',
] as const

const metaRows: { label: string; value: string; href?: string }[] = [
  { label: 'Год производства', value: '2019', href: 'https://www.kinopoisk.ru/lists/movies/year--2019/' },
  { label: 'Страна', value: 'США', href: 'https://www.kinopoisk.ru/lists/movies/country--1/' },
  { label: 'Жанр', value: 'детектив, комедия, драма, криминал' },
  { label: 'Слоган', value: '«СССССС»' },
  { label: 'Режиссер', value: 'Райан Джонсон', href: 'https://www.kinopoisk.ru/name/544815/' },
  { label: 'Сценарий', value: 'Райан Джонсон', href: 'https://www.kinopoisk.ru/name/544815/' },
  { label: 'Продюсер', value: 'Рэм Бергман', href: 'https://www.kinopoisk.ru/name/19230/' },
  { label: 'Оператор', value: 'Стив Йедлин', href: 'https://www.kinopoisk.ru/name/612900/' },
  { label: 'Композитор', value: 'Нэйтан Джонсон', href: 'https://www.kinopoisk.ru/name/673884/' },
  { label: 'Художник', value: 'Дэвид Крэнк', href: 'https://www.kinopoisk.ru/name/1986364/' },
  { label: 'Монтаж', value: 'Боб Дюксе', href: 'https://www.kinopoisk.ru/name/29742/' },
  { label: 'Бюджет', value: '$40 000 000', href: 'https://www.kinopoisk.ru/film/1188529/box/' },
  { label: 'Зрители', value: '1.4 млн, ...', href: 'https://www.kinopoisk.ru/film/1188529/dates/' },
  { label: 'Премьера', value: '10,10,2001' },
  { label: 'Возраст', value: '18+' },
  { label: 'Рейтинг MPAA', value: 'PG-13' },
  { label: 'Время', value: '2 ч 10 мин' },
]

export function FilmPage() {
  const [tab, setTab] = useState<(typeof overviewTabs)[number]>('Описание')

  return (
    <div className="flex min-h-dvh flex-col bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea] antialiased">
      <SiteHeader variant="app" />

      <main className="flex-1">
        <section className="mx-auto max-w-[1920px] px-4 py-8 sm:px-8 lg:px-16 xl:px-32">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,867px)_1fr] lg:items-start lg:gap-12 xl:gap-16">
            <div className="relative mx-auto w-full max-w-[867px] overflow-hidden rounded-[30px]">
              <div className="relative aspect-[867/488] w-full">
                <img
                  src={siteAssets.cardClip}
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                />
                <div
                  className="absolute right-4 top-4 flex h-12 min-w-[4.5rem] items-center justify-center rounded-[11px] px-2 text-[#0f0f12] sm:right-6 sm:top-6 sm:h-14"
                  style={{
                    backgroundImage:
                      'linear-gradient(106.37deg, rgb(242, 169, 0) 15.38%, rgb(255, 251, 212) 43.41%, rgb(242, 169, 0) 102.2%)',
                  }}
                >
                  <span className="text-2xl font-bold">9.2</span>
                </div>
              </div>
            </div>

            <div className="min-w-0 space-y-6">
              <h1 className="font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-4xl lg:text-[48px]">
                Глазик (2025)
              </h1>
              <div className="space-y-2 text-xl leading-relaxed text-[#a1a1a6] sm:text-2xl lg:text-4xl">
                <p>Описание опсание описание</p>
                <p>
                  Описание <span className="text-[#eaeaea]">описание </span>
                  опсание описание
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  className="flex h-24 min-w-[min(100%,375px)] items-center gap-4 rounded-[25px] px-6 shadow-[6px_9px_13.4px_rgba(0,0,0,0.25)]"
                  style={{
                    backgroundImage:
                      'linear-gradient(122.15deg, rgb(242, 169, 0) 89.1%, rgb(255, 251, 212) 6.94%, rgb(242, 169, 0) 103%)',
                  }}
                >
                  <img
                    src={siteAssets.playBold}
                    alt=""
                    className="size-14 shrink-0"
                    aria-hidden
                  />
                  <span className="flex-1 text-center font-['Montserrat',sans-serif] text-2xl font-semibold text-black sm:text-4xl">
                    Смотреть
                  </span>
                </button>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    className="flex h-[68px] min-w-[200px] items-center justify-center rounded-[31px] bg-[#2a2a2e] px-6 font-['Montserrat',sans-serif] text-xl font-medium text-[#a1a1a6] sm:text-2xl"
                  >
                    Поделиться
                  </button>
                  <button
                    type="button"
                    className="h-[68px] w-[85px] overflow-hidden rounded-[31px]"
                    aria-label="Дополнительно"
                  >
                    <img
                      src={siteAssets.editShareCard}
                      alt=""
                      className="size-full object-cover"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="w-full leading-none">
          <img
            src={siteAssets.divider}
            alt=""
            className="block h-auto w-full"
            aria-hidden
          />
        </div>

        <section className="mx-auto max-w-[1920px] px-4 py-10 sm:px-8 lg:px-16 xl:px-32">
          <h2 className="font-['Dela_Gothic_One',sans-serif] text-3xl text-[#eaeaea] sm:text-[40px] lg:text-[48px]">
            О короткометражном фильме
          </h2>
          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <dl className="space-y-0">
              {metaRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 border-b border-[#2a2a2e] py-3 sm:grid-cols-[minmax(0,280px)_1fr] sm:gap-8"
                >
                  <dt className="text-lg text-[#a1a1a6] sm:text-2xl">{row.label}</dt>
                  <dd className="text-lg text-[#eaeaea] sm:text-2xl">
                    {row.href ? (
                      <a
                        href={row.href}
                        className="underline decoration-solid underline-offset-2 hover:text-white"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <div>
              <h3 className="font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-[40px] lg:text-[48px]">
                Актеры
              </h3>
              <p className="mt-6 text-xl text-[#a1a1a6] sm:text-2xl">
                Список актеров появится позже.
              </p>
            </div>
          </div>
        </section>

        <div className="w-full leading-none">
          <img
            src={siteAssets.divider}
            alt=""
            className="block h-auto w-full"
            aria-hidden
          />
        </div>

        <section className="mx-auto max-w-[1920px] px-4 py-10 sm:px-8 lg:px-16 xl:px-32">
          <h2 className="font-['Dela_Gothic_One',sans-serif] text-3xl text-[#eaeaea] sm:text-[40px] lg:text-[48px]">
            Обзор
          </h2>
          <div className="mt-6 flex flex-wrap gap-6 border-b border-[#2a2a2e] pb-4 sm:gap-10">
            {overviewTabs.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`font-['Montserrat',sans-serif] text-2xl font-semibold sm:text-3xl ${
                  tab === t ? 'text-[#eaeaea]' : 'text-[#7e7e83]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="mt-8 space-y-4 text-2xl leading-relaxed text-[#a1a1a6] sm:text-4xl">
            <p>
              Описание опсание описание Описание опсание описание Описание опсание описание Описание
              опсание описание
            </p>
            <p>
              Описание <span className="text-[#eaeaea]">описание </span>
              опсание описание Описание опсание описание Описание опсание описание Описание опсание
              описание
            </p>
          </div>
        </section>

        <div className="w-full leading-none">
          <img
            src={siteAssets.divider}
            alt=""
            className="block h-auto w-full"
            aria-hidden
          />
        </div>

        <ContentSection
          title={
            <span className="inline-flex items-center gap-3">
              Похожее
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
