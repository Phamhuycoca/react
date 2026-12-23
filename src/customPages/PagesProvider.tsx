import { useMemo, type PropsWithChildren } from 'react'
import { upsertById } from '../storage/upsertById'
import { useStoredValue } from '../storage/useStoredValue'
import { PagesContext, type PagesContextValue } from './pagesContext'
import { loadPages, PAGES_KEY, storePages } from './pageStorage'

export function PagesProvider({ children }: PropsWithChildren) {
  const [pages, commit] = useStoredValue(PAGES_KEY, loadPages, storePages)
  const value = useMemo<PagesContextValue>(
    () => ({
      pages,
      // Đọc lại từ bộ nhớ để không ghi đè thay đổi của tab khác.
      savePage: (page) => commit(upsertById(loadPages(), page)),
      deletePage: (id) => commit(loadPages().filter((page) => page.id !== id)),
    }),
    [pages, commit],
  )
  return <PagesContext value={value}>{children}</PagesContext>
}
