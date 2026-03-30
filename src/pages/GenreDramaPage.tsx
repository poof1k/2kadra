import { siteAssets } from '../assets/siteAssets'
import { FilmCard } from '../components/FilmCard'
import { FilterField } from '../components/FilterField'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

export function GenreDramaPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea] antialiased">
      <SiteHeader variant="app" />

      <div className="flex flex-1 flex-col lg:flex-row">
        <aside className="w-full shrink-0 bg-[#0f0f12] px-6 py-8 lg:w-[492px] lg:min-h-[calc(100dvh-1px)]">
          <div className="mx-auto flex max-w-[396px] flex-col gap-8">
            <FilterField label="Жанры" value="Драма" />
            <FilterField label="Годы" value="Все годы" muted />
            <FilterField label="Страны" value="Все страны" muted />
            <FilterField label="Формат" value="Короткий метр" />
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-[867px] flex-col gap-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <h1 className="font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-4xl lg:text-[48px]">
                Драма
              </h1>
              <button
                type="button"
                className="flex h-16 w-full max-w-md items-center justify-between rounded-[31px] bg-[#2a2a2e] px-4 sm:h-20 sm:px-6"
              >
                <span className="truncate font-['Montserrat',sans-serif] text-xl font-medium text-[#a1a1a6] sm:text-2xl">
                  Сортировать по
                </span>
                <span className="inline-flex size-10 shrink-0 rotate-90 items-center justify-center sm:size-[54px]">
                  <img src={siteAssets.arrowRight} alt="" className="size-full" aria-hidden />
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-8">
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
              <FilmCard
                imageSrc={siteAssets.cardNew}
                title="Лежунька"
                rating="8.8"
                ratingStyle="gold"
                to="/film/lezhunka"
              />
              <FilmCard
                imageSrc={siteAssets.cardClip}
                title="Компутер"
                rating="5.8"
                ratingStyle="muted"
                to="/film/komputer"
              />
            </div>
          </div>
        </main>
      </div>

      <SiteFooter />
    </div>
  )
}
