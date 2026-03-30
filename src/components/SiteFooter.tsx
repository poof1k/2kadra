import { Link } from 'react-router-dom'
import { siteAssets } from '../assets/siteAssets'

export function SiteFooter() {
  return (
    <footer
      id="contacts"
      className="mt-auto bg-[#0f0f12] px-4 py-12 sm:px-8 lg:px-16 xl:px-32"
    >
      <div className="mx-auto grid max-w-[1920px] gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
        <div className="flex flex-col gap-4 font-['Montserrat',sans-serif] text-xl text-[#a1a1a6] sm:text-2xl">
          <Link to="/about" className="hover:text-[#eaeaea]">
            О нас
          </Link>
          <Link to="/partners" className="hover:text-[#eaeaea]">
            Партнерам
          </Link>
        </div>
        <div className="flex flex-col gap-4 font-['Montserrat',sans-serif] text-xl text-[#a1a1a6] sm:text-2xl">
          <a
            href="https://dvakadra.ru"
            className="underline decoration-solid underline-offset-2 hover:text-[#eaeaea]"
          >
            Политика приватности
          </a>
          <a
            href="https://dvakadra.ru"
            className="underline decoration-solid underline-offset-2 hover:text-[#eaeaea]"
          >
            Пользовательское соглашение
          </a>
        </div>
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-4">
            <a
              href="https://t.me/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:opacity-90"
              aria-label="Telegram"
            >
              <img
                src={siteAssets.telegram}
                alt=""
                className="size-[62px] sm:size-[74px]"
              />
            </a>
            <a
              href="https://vk.com/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:opacity-90"
              aria-label="ВКонтакте"
            >
              <img src={siteAssets.vk} alt="" className="size-[54px] sm:size-[62px]" />
            </a>
          </div>
          <a
            href="mailto:DvaKadra@gmail.com"
            className="font-['Montserrat',sans-serif] text-xl text-[#a1a1a6] hover:text-[#eaeaea] sm:text-2xl"
          >
            DvaKadra@gmail.com
          </a>
        </div>
      </div>
    </footer>
  )
}
