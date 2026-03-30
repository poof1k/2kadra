import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { UserDto } from '../api/client'
import * as api from '../api/client'

type AuthContextValue = {
  user: UserDto | null
  loading: boolean
  login: (identifier: string, password: string) => Promise<void>
  registerEmail: (email: string, password: string, displayName?: string) => Promise<void>
  registerPhone: (phone: string, password: string, displayName?: string) => Promise<void>
  logout: () => void
  refresh: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserDto | null>(null)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    const token = localStorage.getItem('access_token')
    if (!token) {
      setUser(null)
      setLoading(false)
      return
    }
    try {
      const me = await api.fetchMe(token)
      setUser(me)
    } catch {
      localStorage.removeItem('access_token')
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const login = useCallback(async (identifier: string, password: string) => {
    const { access_token } = await api.login(identifier, password)
    localStorage.setItem('access_token', access_token)
    const me = await api.fetchMe(access_token)
    setUser(me)
  }, [])

  const registerEmail = useCallback(
    async (email: string, password: string, displayName?: string) => {
      const { access_token } = await api.registerEmail(email, password, displayName)
      localStorage.setItem('access_token', access_token)
      const me = await api.fetchMe(access_token)
      setUser(me)
    },
    [],
  )

  const registerPhone = useCallback(
    async (phone: string, password: string, displayName?: string) => {
      const { access_token } = await api.registerPhone(phone, password, displayName)
      localStorage.setItem('access_token', access_token)
      const me = await api.fetchMe(access_token)
      setUser(me)
    },
    [],
  )

  const logout = useCallback(() => {
    localStorage.removeItem('access_token')
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      registerEmail,
      registerPhone,
      logout,
      refresh,
    }),
    [user, loading, login, registerEmail, registerPhone, logout, refresh],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
