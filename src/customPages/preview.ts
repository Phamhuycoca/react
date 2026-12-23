import { createContext, useContext } from 'react'
import { useSearchParams } from 'react-router'
import type { DataSource } from '../dataSources'

/** `true` trong trình sửa trang. */
export const PreviewContext = createContext(false)

/** Tham số trên URL của trang; trong trình sửa thì dùng giá trị mẫu. */
export function useBlockParams(
  source: DataSource | undefined,
): Record<string, string> {
  const preview = useContext(PreviewContext)
  const [search] = useSearchParams()
  return preview ? (source?.sampleParams ?? {}) : Object.fromEntries(search)
}
