import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

type Mode = 'email' | 'phone'

export function RegisterPage() {
  const { registerEmail, registerPhone } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<Mode>('email')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [password2, setPassword2] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (password.length < 8) {
      setError('Пароль не короче 8 символов')
      return
    }
    if (password !== password2) {
      setError('Пароли не совпадают')
      return
    }
    setPending(true)
    try {
      if (mode === 'email') {
        await registerEmail(email.trim(), password, displayName.trim() || undefined)
      } else {
        await registerPhone(phone.trim(), password, displayName.trim() || undefined)
      }
      navigate('/account', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка регистрации')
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
            Регистрация
          </h1>
          <p className="mt-2 text-center text-[#a1a1a6] sm:text-lg">
            Укажите почту или телефон и пароль
          </p>

          <div className="mt-8 flex rounded-[20px] bg-[#2a2a2e] p-1">
            <button
              type="button"
              onClick={() => setMode('email')}
              className={`flex-1 rounded-[16px] py-3 text-center text-lg font-medium transition ${
                mode === 'email' ? 'bg-[#141418] text-[#eaeaea]' : 'text-[#a1a1a6]'
              }`}
            >
              Почта
            </button>
            <button
              type="button"
              onClick={() => setMode('phone')}
              className={`flex-1 rounded-[16px] py-3 text-center text-lg font-medium transition ${
                mode === 'phone' ? 'bg-[#141418] text-[#eaeaea]' : 'text-[#a1a1a6]'
              }`}
            >
              Телефон
            </button>
          </div>

          <form onSubmit={onSubmit} className="mt-6 space-y-5">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-[#a1a1a6]">
                Имя (необязательно)
              </label>
              <input
                id="name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full rounded-[20px] border border-transparent bg-[#2a2a2e] px-4 py-3 text-lg text-[#eaeaea] outline-none ring-[#f2a900] placeholder:text-[#6b6b70] focus:ring-2"
                placeholder="Как к вам обращаться"
              />
            </div>

            {mode === 'email' ? (
              <div>
                <label htmlFor="em" className="mb-2 block text-sm text-[#a1a1a6]">
                  Email
                </label>
                <input
                  id="em"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-[20px] border border-transparent bg-[#2a2a2e] px-4 py-3 text-lg text-[#eaeaea] outline-none ring-[#f2a900] placeholder:text-[#6b6b70] focus:ring-2"
                  placeholder="you@example.com"
                  required
                />
              </div>
            ) : (
              <div>
                <label htmlFor="ph" className="mb-2 block text-sm text-[#a1a1a6]">
                  Телефон
                </label>
                <input
                  id="ph"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-[20px] border border-transparent bg-[#2a2a2e] px-4 py-3 text-lg text-[#eaeaea] outline-none ring-[#f2a900] placeholder:text-[#6b6b70] focus:ring-2"
                  placeholder="+7 999 000-00-00"
                  required
                />
              </div>
            )}

            <div>
              <label htmlFor="pw1" className="mb-2 block text-sm text-[#a1a1a6]">
                Пароль
              </label>
              <input
                id="pw1"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-[20px] border border-transparent bg-[#2a2a2e] px-4 py-3 text-lg text-[#eaeaea] outline-none ring-[#f2a900] placeholder:text-[#6b6b70] focus:ring-2"
                placeholder="Не менее 8 символов"
                required
                minLength={8}
              />
            </div>
            <div>
              <label htmlFor="pw2" className="mb-2 block text-sm text-[#a1a1a6]">
                Повтор пароля
              </label>
              <input
                id="pw2"
                type="password"
                autoComplete="new-password"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
                className="w-full rounded-[20px] border border-transparent bg-[#2a2a2e] px-4 py-3 text-lg text-[#eaeaea] outline-none ring-[#f2a900] placeholder:text-[#6b6b70] focus:ring-2"
                placeholder="Ещё раз"
                required
                minLength={8}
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
              {pending ? 'Создаём…' : 'Зарегистрироваться'}
            </button>
          </form>

          <p className="mt-6 text-center text-[#a1a1a6]">
            Уже есть аккаунт?{' '}
            <Link to="/login" className="font-medium text-[#eaeaea] underline underline-offset-2">
              Войти
            </Link>
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
