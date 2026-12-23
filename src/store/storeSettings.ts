import type { CustomPage } from '../customPages'
import { isRecord } from '../storage/isRecord'

export interface StoreSettings {
  name: string
  /** Rỗng: chưa chọn. */
  homePageId: string
  /** Theo thứ tự hiện trên menu. */
  menuPageIds: string[]
}

/**
 * Lưu trong trình duyệt. Khi có máy chủ, thay `loadSettings` và
 * `storeSettings` bằng lời gọi API.
 */
export const STORE_KEY = 'app.store'

export function parseSettings(text: string | null): StoreSettings {
  let value: unknown
  try {
    value = JSON.parse(text ?? 'null')
  } catch {
    value = null
  }
  const saved = isRecord(value) ? value : {}
  return {
    name:
      typeof saved.name === 'string' && saved.name.trim()
        ? saved.name
        : 'Cửa hàng',
    homePageId: typeof saved.homePageId === 'string' ? saved.homePageId : '',
    menuPageIds: Array.isArray(saved.menuPageIds)
      ? saved.menuPageIds.filter((id) => typeof id === 'string')
      : [],
  }
}

export function loadSettings(): StoreSettings {
  try {
    return parseSettings(localStorage.getItem(STORE_KEY))
  } catch {
    return parseSettings(null)
  }
}

/** Có thể ném lỗi khi bộ nhớ trình duyệt đầy hoặc bị chặn. */
export function storeSettings(settings: StoreSettings) {
  localStorage.setItem(STORE_KEY, JSON.stringify(settings))
}

/** Bỏ trang đã xóa hoặc không còn công khai. */
export function getStorePages(
  { homePageId, menuPageIds }: StoreSettings,
  pages: CustomPage[],
): { home: CustomPage | undefined; menu: CustomPage[] } {
  const find = (id: string) =>
    pages.find((page) => page.id === id && page.visibility === 'public')
  return {
    home: find(homePageId),
    menu: menuPageIds.map(find).filter((page) => page !== undefined),
  }
}
