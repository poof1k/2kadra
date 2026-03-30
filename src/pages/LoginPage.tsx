import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setPending(true)
    try {
      await login(identifier.trim(), password)
      navigate('/account', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка входа')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea] antialiased">
      <SiteHeader variant="home" />

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-[30px] border border-[#2a2a2e] bg-[#0f0f12] p-8 shadow-[0_8px_32px_rgba(0,0,0,0.35)] sm:p-10">
          <h1 className="text-center font-['Dela_Gothic_One',sans-serif] text-3xl sm:text-4xl">
            Вход
          </h1>
          <p className="mt-2 text-center text-[#a1a1a6] sm:text-lg">
            Почта или телефон и пароль
          </p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="id" className="mb-2 block text-sm text-[#a1a1a6]">
                Email или телефон
              </label>
              <input
                id="id"
                name="identifier"
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="w-full rounded-[20px] border border-transparent bg-[#2a2a2e] px-4 py-3 text-lg text-[#eaeaea] outline-none ring-[#f2a900] placeholder:text-[#6b6b70] focus:ring-2"
                placeholder="name@mail.ru или +7 999 000-00-00"
                required
              />
            </div>
            <div>
              <label htmlFor="pw" className="mb-2 block text-sm text-[#a1a1a6]">
                Пароль
              </label>
              <input
                id="pw"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-[20px] border border-transparent bg-[#2a2a2e] px-4 py-3 text-lg text-[#eaeaea] outline-none ring-[#f2a900] placeholder:text-[#6b6b70] focus:ring-2"
                placeholder="••••••••"
                required
                minLength={1}
              />
            </div>

            {error ? (
              <p className="rounded-xl bg-red-950/50 px-3 py-2 text-sm text-red-200">{error}</p>
            ) : null}

            <button
              type="submit"
              disabled={pending}
              className="flex w-full items-center justify-center rounded-[25px] py-4 text-lg font-semibold text-black transition disabled:opacity-60"
              style={{
                backgroundImage:
                  'linear-gradient(122.15deg, rgb(242, 169, 0) 89.1%, rgb(255, 251, 212) 6.94%, rgb(242, 169, 0) 103%)',
              }}
            >
              {pending ? 'Вход…' : 'Войти'}
            </button>
          </form>

          <p className="mt-6 text-center text-[#a1a1a6]">
            Нет аккаунта?{' '}
            <Link to="/register" className="font-medium text-[#eaeaea] underline underline-offset-2">
              Регистрация
            </Link>
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
