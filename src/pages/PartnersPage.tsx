import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

export function PartnersPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea] antialiased">
      <SiteHeader variant="app" />

      <main className="flex-1 px-4 py-10 sm:px-8 lg:px-16 xl:px-32">
        <div className="mx-auto max-w-[1200px]">
          <h1 className="font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-4xl lg:text-[48px]">
            Партнерам
          </h1>
          <div className="mt-8 space-y-6 text-xl leading-relaxed text-[#eaeaea] sm:text-2xl">
            <p>
              Мы открыты к сотрудничеству с фестивалями, дистрибьюторами, образовательными платформами
              и брендами, которые разделяют ценность короткого метра как культурного формата.
            </p>
            <p>
              Если вы хотите обсудить медиапартнёрство, интеграции, спецпроекты или размещение
              контента, напишите нам на почту{' '}
              <a
                href="mailto:DvaKadra@gmail.com"
                className="underline decoration-solid underline-offset-2 hover:text-white"
              >
                DvaKadra@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
