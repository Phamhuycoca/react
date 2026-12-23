import { createContext, useContext } from 'react'
import { useAuth } from '../auth'
import type { CustomPage } from './types'

export interface PagesContextValue {
  pages: CustomPage[]
  /** Tạo mới hoặc cập nhật theo id. */
  savePage: (page: CustomPage) => void
  deletePage: (id: string) => void
}

export const PagesContext = createContext<PagesContextValue | null>(null)

export function usePages(): PagesContextValue {
  const value = useContext(PagesContext)
  if (!value) throw new Error('usePages phải nằm trong PagesProvider')
  return value
}

export function useCanViewPage(): (page: CustomPage) => boolean {
  const { user, can } = useAuth()
  return (page) =>
    page.visibility === 'public' ||
    (user !== null &&
      (can('pages.manage') || page.roles.includes(user.role)))
}
