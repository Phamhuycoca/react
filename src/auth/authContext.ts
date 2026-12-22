import { createContext, useContext } from 'react'
import type { Credentials, User } from './authService'
import type { Permission } from './permissions'

export interface AuthContextValue {
  user: User | null
  /** Người dùng hiện tại có quyền này không. */
  can: (permission: Permission) => boolean
  login: (credentials: Credentials, remember: boolean) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth phải nằm trong AuthProvider')
  return value
}
