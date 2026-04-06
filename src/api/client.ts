const API_BASE = import.meta.env.VITE_API_URL ?? ''

function getErrorMessage(data: unknown): string {
  if (data && typeof data === 'object' && 'detail' in data) {
    const d = (data as { detail: unknown }).detail
    if (typeof d === 'string') return d
    if (Array.isArray(d)) {
      return d.map((x) => (typeof x === 'object' && x && 'msg' in x ? String((x as { msg: string }).msg) : String(x))).join(', ')
    }
  }
  return 'Ошибка запроса'
}

export type UserDto = {
  id: number
  email: string | null
  phone: string | null
  display_name: string | null
  avatar_url: string | null
  cover_url: string | null
  following_count: number
  followers_count: number
  videos_count: number
}

export type UserBriefDto = {
  id: number
  display_name: string | null
  avatar_url: string | null
}

export type UserProfileDto = {
  id: number
  display_name: string | null
  avatar_url: string | null
  cover_url: string | null
  following_count: number
  followers_count: number
  videos_count: number
  is_following: boolean | null
}

export type TokenResponse = {
  access_token: string
  token_type: string
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit & { token?: string | null } = {},
): Promise<T> {
  const { token, ...rest } = options
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(rest.headers as Record<string, string> | undefined),
  }
  const t = token ?? localStorage.getItem('access_token')
  if (t) headers.Authorization = `Bearer ${t}`

  const res = await fetch(`${API_BASE}${path}`, { ...rest, headers })

  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(getErrorMessage(data))
  }

  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export async function registerEmail(email: string, password: string, displayName?: string) {
  return apiRequest<TokenResponse>('/api/auth/register/email', {
    method: 'POST',
    body: JSON.stringify({
      email,
      password,
      display_name: displayName || null,
    }),
    token: null,
  })
}

export async function registerPhone(phone: string, password: string, displayName?: string) {
  return apiRequest<TokenResponse>('/api/auth/register/phone', {
    method: 'POST',
    body: JSON.stringify({
      phone,
      password,
      display_name: displayName || null,
    }),
    token: null,
  })
}

export async function login(identifier: string, password: string) {
  return apiRequest<TokenResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ identifier, password }),
    token: null,
  })
}

export async function fetchMe(token: string) {
  return apiRequest<UserDto>('/api/me', { token })
}

export type VideoDto = {
  id: number
  owner_id: number
  title: string
  description: string | null
  genre: string | null
  year_created: number | null
  tags: string | null
  video_url: string
  poster_url: string
  created_at: string | null
}

export async function fetchVideos() {
  return apiRequest<VideoDto[]>('/api/videos')
}

export async function fetchVideo(id: number) {
  return apiRequest<VideoDto>(`/api/videos/${id}`)
}

export async function fetchMyVideos() {
  return apiRequest<VideoDto[]>('/api/videos/my')
}

export async function uploadVideo(formData: FormData) {
  const token = localStorage.getItem('access_token')
  const headers: HeadersInit = {}
  if (token) headers.Authorization = `Bearer ${token}`
  const res = await fetch(`${API_BASE}/api/videos`, {
    method: 'POST',
    body: formData,
    headers,
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(getErrorMessage(data))
  }
  return res.json() as Promise<VideoDto>
}

export async function uploadProfileAvatar(file: File) {
  const fd = new FormData()
  fd.append('file', file)
  const token = localStorage.getItem('access_token')
  const headers: HeadersInit = {}
  if (token) headers.Authorization = `Bearer ${token}`
  const res = await fetch(`${API_BASE}/api/me/avatar`, {
    method: 'POST',
    body: fd,
    headers,
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(getErrorMessage(data))
  }
  return res.json() as Promise<UserDto>
}

export async function uploadProfileCover(file: File) {
  const fd = new FormData()
  fd.append('file', file)
  const token = localStorage.getItem('access_token')
  const headers: HeadersInit = {}
  if (token) headers.Authorization = `Bearer ${token}`
  const res = await fetch(`${API_BASE}/api/me/cover`, {
    method: 'POST',
    body: fd,
    headers,
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(getErrorMessage(data))
  }
  return res.json() as Promise<UserDto>
}

export async function fetchUserProfile(userId: number) {
  return apiRequest<UserProfileDto>(`/api/users/${userId}/profile`)
}

export async function fetchFollowers(userId: number) {
  return apiRequest<UserBriefDto[]>(`/api/users/${userId}/followers`)
}

export async function fetchFollowing(userId: number) {
  return apiRequest<UserBriefDto[]>(`/api/users/${userId}/following`)
}

export async function followUser(userId: number) {
  return apiRequest<UserProfileDto>(`/api/users/${userId}/follow`, { method: 'POST' })
}

export async function unfollowUser(userId: number) {
  return apiRequest<UserProfileDto>(`/api/users/${userId}/follow`, { method: 'DELETE' })
}

export type VideoPatchBody = {
  title?: string
  description?: string | null
  genre?: string | null
  year_created?: number | null
  tags?: string | null
}

export async function patchVideo(videoId: number, body: VideoPatchBody) {
  return apiRequest<VideoDto>(`/api/videos/${videoId}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  })
}
