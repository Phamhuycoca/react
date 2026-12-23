import { createContext, useContext } from 'react'
import type { StoreSettings } from './storeSettings'

export interface StoreContextValue {
  settings: StoreSettings
  /** Chỉ ghi các mục được truyền vào. */
  saveSettings: (changes: Partial<StoreSettings>) => void
}

export const StoreContext = createContext<StoreContextValue | null>(null)

export function useStore(): StoreContextValue {
  const value = useContext(StoreContext)
  if (!value) throw new Error('useStore phải nằm trong StoreProvider')
  return value
}
