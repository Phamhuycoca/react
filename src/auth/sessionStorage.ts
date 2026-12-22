import type { Session } from './authService'
import { isRole } from './permissions'

const KEY = 'app.session'

function isSession(value: unknown): value is Session {
  const session = value as Partial<Session> | null
  return (
    typeof session?.token === 'string' &&
    typeof session.user?.username === 'string' &&
    typeof session.user.name === 'string' &&
    isRole(session.user.role)
  )
}

export function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY)
    const value: unknown = raw ? JSON.parse(raw) : null
    return isSession(value) ? value : null
  } catch {
    return null
  }
}

/** `remember`: giữ đăng nhập sau khi đóng trình duyệt. */
export function saveSession(session: Session, remember: boolean) {
  clearSession()
  const storage = remember ? localStorage : sessionStorage
  storage.setItem(KEY, JSON.stringify(session))
}

export function clearSession() {
  localStorage.removeItem(KEY)
  sessionStorage.removeItem(KEY)
}
