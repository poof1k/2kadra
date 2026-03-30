import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

export function AuthorsPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea] antialiased">
      <SiteHeader variant="app" />

      <main className="flex-1 px-4 py-10 sm:px-8 lg:px-16 xl:px-32">
        <div className="mx-auto max-w-[1200px]">
          <h1 className="font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-4xl lg:text-[48px]">
            Авторы
          </h1>
          <p className="mt-6 text-xl text-[#a1a1a6] sm:text-2xl">
            Каталог авторов и портфолио появятся здесь.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
