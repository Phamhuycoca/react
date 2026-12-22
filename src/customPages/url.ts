/** Đường dẫn trong ứng dụng, ví dụ /members. */
export function isInternalUrl(url: string): boolean {
  return /^\/(?![/\\])/.test(url)
}

/** Chỉ cho phép trang trong ứng dụng và http(s), chặn javascript:... */
export function isSafeUrl(url: string): boolean {
  if (isInternalUrl(url)) return true
  try {
    return ['http:', 'https:'].includes(new URL(url).protocol)
  } catch {
    return false
  }
}
