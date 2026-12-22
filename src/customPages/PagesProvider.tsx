import {
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import { PagesContext, type PagesContextValue } from './pagesContext'
import { loadPages, PAGES_KEY, storePages } from './pageStorage'
import type { CustomPage } from './types'

export function PagesProvider({ children }: PropsWithChildren) {
  const [pages, setPages] = useState(loadPages)

  // Cập nhật khi trang được sửa ở tab khác.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === PAGES_KEY || event.key === null) setPages(loadPages())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const value = useMemo<PagesContextValue>(() => {
    const commit = (next: CustomPage[]) => {
      storePages(next)
      setPages(next)
    }
    return {
      pages,
      // Đọc lại từ bộ nhớ để không ghi đè thay đổi của tab khác.
      savePage: (page) => {
        const current = loadPages()
        commit(
          current.some(({ id }) => id === page.id)
            ? current.map((item) => (item.id === page.id ? page : item))
            : [...current, page],
        )
      },
      deletePage: (id) => commit(loadPages().filter((page) => page.id !== id)),
    }
  }, [pages])

  return <PagesContext value={value}>{children}</PagesContext>
}
