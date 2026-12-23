import { createContext, useContext } from 'react'
import type { DataSource } from './types'

export interface SourcesContextValue {
  sources: DataSource[]
  /** Tạo mới hoặc cập nhật theo id. */
  saveSource: (source: DataSource) => void
  deleteSource: (id: string) => void
}

export const SourcesContext = createContext<SourcesContextValue | null>(null)

export function useSources(): SourcesContextValue {
  const value = useContext(SourcesContext)
  if (!value) throw new Error('useSources phải nằm trong SourcesProvider')
  return value
}
