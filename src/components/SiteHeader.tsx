import { Link, NavLink } from 'react-router-dom'
import { siteAssets } from '../assets/siteAssets'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/drama', label: 'Короткие метры' },
  { to: '/clips', label: 'Клипы' },
  { to: '/shows', label: 'Шоу' },
  { to: '/sections', label: 'Разделы' },
  { to: '/authors', label: 'Авторы' },
] as const

type SiteHeaderProps = {
  variant?: 'home' | 'app'
}

export function SiteHeader({ variant = 'home' }: SiteHeaderProps) {
  const { user, logout } = useAuth()

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "font-['Montserrat',sans-serif] text-lg font-medium transition sm:text-xl lg:text-[28px]",
      isActive ? 'text-white' : 'text-[#eaeaea] hover:text-white',
    ].join(' ')

  return (
    <header className="relative bg-[#0f0f12]">
      <div className="mx-auto max-w-[1920px] px-4 pb-8 pt-6 sm:px-8 lg:px-16 xl:px-32">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:justify-between xl:gap-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 lg:gap-10">
            <Link to="/" className="shrink-0">
              <img
                src={siteAssets.logo}
                alt="Два кадра"
                className="size-[72px] object-cover sm:size-[100px] lg:size-[115px]"
              />
            </Link>
            <div className="relative min-w-0 flex-1 sm:max-w-md lg:max-w-[483px]">
              <div className="flex h-16 items-center gap-3 rounded-[31px] bg-[#2a2a2e] pl-4 pr-4 sm:h-20 sm:pl-5">
                <img
                  src={siteAssets.search}
                  alt=""
                  className="size-8 shrink-0 sm:size-[38px]"
                  aria-hidden
                />
                <span className="truncate font-['Montserrat',sans-serif] text-lg font-medium text-[#a1a1a6] sm:text-2xl">
                  Поиск
                </span>
              </div>
            </div>
          </div>

          <Link
            to="/"
            className="text-center font-['Dela_Gothic_One',sans-serif] text-3xl tracking-tight text-[#eaeaea] sm:text-4xl lg:text-[48px] xl:flex-1 xl:self-center"
          >
            ДВА КАДРА
          </Link>

          {variant === 'home' ? (
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-end xl:min-w-[280px] xl:flex-col xl:items-end">
              <Link
                to="/#contacts"
                className="font-['Montserrat',sans-serif] text-lg text-[#a1a1a6] sm:text-2xl"
              >
                Контакты
              </Link>
              {user ? (
                <>
                  <Link
                    to="/account"
                    className="font-['Montserrat',sans-serif] text-lg text-[#eaeaea] underline-offset-4 hover:underline sm:text-2xl"
                  >
                    Профиль
                  </Link>
                  <button
                    type="button"
                    onClick={() => logout()}
                    className="font-['Montserrat',sans-serif] text-lg text-[#a1a1a6] hover:text-[#eaeaea] sm:text-2xl"
                  >
                    Выйти
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="font-['Montserrat',sans-serif] text-lg text-[#eaeaea] sm:text-2xl"
                  >
                    Войти
                  </Link>
                  <Link
                    to="/register"
                    className="relative block w-full max-w-[260px] sm:w-auto"
                  >
                    <div
                      className="flex h-16 items-center gap-3 rounded-[25px] pl-12 pr-8 shadow-[6px_9px_13.4px_rgba(0,0,0,0.25)] sm:h-20 sm:min-w-[260px] sm:pl-14"
                      style={{
                        backgroundImage:
                          'linear-gradient(122.15deg, rgb(242, 169, 0) 89.1%, rgb(255, 251, 212) 6.94%, rgb(242, 169, 0) 103%)',
                      }}
                    >
                      <img
                        src={siteAssets.account}
                        alt=""
                        className="absolute left-4 top-1/2 size-9 -translate-y-1/2 sm:left-5 sm:size-11"
                        aria-hidden
                      />
                      <span className="w-full text-center font-['Montserrat',sans-serif] text-lg text-black sm:text-2xl">
                        Регистрация
                      </span>
                    </div>
                  </Link>
                </>
              )}
            </div>
          ) : user ? (
            <div className="flex items-center justify-center gap-4 sm:gap-6 xl:min-w-[200px] xl:justify-end">
              <button
                type="button"
                className="rounded-lg p-1 transition hover:bg-white/5"
                aria-label="Избранное"
              >
                <img
                  src={siteAssets.bookmark}
                  alt=""
                  className="size-12 sm:size-14"
                  aria-hidden
                />
              </button>
              <Link
                to="/account"
                className="rounded-full outline-none ring-offset-2 ring-offset-[#0f0f12] focus-visible:ring-2 focus-visible:ring-[#f2a900]"
              >
                <img
                  src={siteAssets.accountAvatarSmall}
                  alt="Профиль"
                  className="size-[72px] rounded-full object-cover sm:size-[90px]"
                />
              </Link>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 xl:min-w-[200px] xl:justify-end">
              <Link
                to="/login"
                className="font-['Montserrat',sans-serif] text-lg text-[#eaeaea] sm:text-2xl"
              >
                Войти
              </Link>
              <Link
                to="/register"
                className="font-['Montserrat',sans-serif] text-lg font-medium text-[#f2a900] sm:text-2xl"
              >
                Регистрация
              </Link>
            </div>
          )}
        </div>

        <nav
          aria-label="Основное меню"
          className="mt-8 flex flex-wrap justify-center gap-x-4 gap-y-3 sm:gap-x-8 lg:mt-10 lg:gap-x-10"
        >
          {navItems.map(({ to, label }) => (
            <NavLink key={label} to={to} className={navLinkClass}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="w-full leading-none">
        <img
          src={siteAssets.dividerBar}
          alt=""
          className="block h-auto w-full"
          aria-hidden
        />
      </div>
    </header>
  )
}
