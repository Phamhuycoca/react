import { isSafeUrl } from '../customPages/url'

const PARAM = /\{([\w-]+)\}/g

export function getParamNames(url: string): string[] {
  return [...new Set([...url.matchAll(PARAM)].map(([, name]) => name))]
}

/** Trả về null khi thiếu tham số, hoặc tham số có thể đổi đường dẫn. */
export function buildUrl(
  url: string,
  params: Record<string, string>,
): string | null {
  const values = getParamNames(url).map((name) =>
    Object.hasOwn(params, name) ? params[name] : '',
  )
  if (values.some((value) => ['', '.', '..'].includes(value.trim()))) return null
  return url.replace(PARAM, (_, name: string) =>
    encodeURIComponent(params[name]),
  )
}

/** Không cho tham số nằm trong tên miền, vì khách sửa được tham số. */
export function isValidSourceUrl(url: string): boolean {
  return isSafeUrl(url) && !/^https?:\/*[^/?#]*[{}]/i.test(url)
}
