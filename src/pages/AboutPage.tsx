import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

export function AboutPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea] antialiased">
      <SiteHeader variant="app" />

      <main className="flex-1 px-4 py-10 sm:px-8 lg:px-16 xl:px-32">
        <div className="mx-auto max-w-[1200px]">
          <h1 className="font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-4xl lg:text-[48px]">
            О нас
          </h1>
          <div className="mt-8 space-y-6 font-['Montserrat',sans-serif] text-xl leading-[45px] text-[#eaeaea] sm:text-2xl">
            <p>
              <span className="font-extrabold">Два кадра</span>
              <span>
                {' '}
                — это стриминговая платформа, посвящённая исключительно короткометражному кино. Мы
                создаём пространство, где короткий метр становится главным форматом: здесь можно
                смотреть художественные короткометражки, открывать новые имена и находить фильмы со
                всего мира.
              </span>
            </p>
            <p>
              Платформа объединяет зрителей и профессионалов индустрии — режиссёров, актёров и других
              исполнителей. Для авторов это возможность показать свои работы, заявить о себе и найти
              свою аудиторию, а для зрителей — открыть уникальные истории, которые умещаются всего в
              несколько минут, но оставляют сильное впечатление.
            </p>
            <p>
              Мы верим, что короткометражное кино — это территория смелых идей, экспериментов и новых
              талантов. «Два кадра» — место, где эти истории получают внимание, которого они
              заслуживают.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
