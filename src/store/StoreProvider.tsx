import { useMemo, type PropsWithChildren } from 'react'
import { useStoredValue } from '../storage/useStoredValue'
import { StoreContext, type StoreContextValue } from './storeContext'
import { loadSettings, STORE_KEY, storeSettings } from './storeSettings'

export function StoreProvider({ children }: PropsWithChildren) {
  const [settings, commit] = useStoredValue(
    STORE_KEY,
    loadSettings,
    storeSettings,
  )
  const value = useMemo<StoreContextValue>(
    () => ({
      settings,
      // Đọc lại từ bộ nhớ để không ghi đè thay đổi của tab khác.
      saveSettings: (changes) => commit({ ...loadSettings(), ...changes }),
    }),
    [settings, commit],
  )
  return <StoreContext value={value}>{children}</StoreContext>
}
