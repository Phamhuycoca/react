import { useMemo, useState, type PropsWithChildren } from 'react'
import { AuthContext, type AuthContextValue } from './authContext'
import { login as requestLogin } from './authService'
import { roleHasPermission } from './permissions'
import { clearSession, loadSession, saveSession } from './sessionStorage'

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState(loadSession)

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      can: (permission) =>
        session !== null && roleHasPermission(session.user.role, permission),
      login: async (credentials, remember) => {
        const next = await requestLogin(credentials)
        saveSession(next, remember)
        setSession(next)
      },
      logout: () => {
        clearSession()
        setSession(null)
      },
    }),
    [session],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
