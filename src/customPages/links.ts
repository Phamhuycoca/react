import { pagePath, type CustomPage } from './types'
import { isSafeUrl } from './url'

/** Địa chỉ đích, hoặc null khi không có hoặc không dùng được. */
export function resolveLink(
  { target, pageId, url }: Record<string, string>,
  pages: CustomPage[],
  query: Record<string, string> = {},
): string | null {
  if (target === 'url') return isSafeUrl(url) ? url : null
  if (target !== 'page') return null
  const page = pages.find(({ id }) => id === pageId)
  if (!page) return null
  const search = new URLSearchParams(query).toString()
  return search ? `${pagePath(page)}?${search}` : pagePath(page)
}
