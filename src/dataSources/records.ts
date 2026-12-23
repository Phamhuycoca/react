import { isRecord } from '../storage/isRecord'
import type { DataRecord } from './types'

const MAX_DEPTH = 4

/** Đọc giá trị theo đường dẫn có dấu chấm. Đường dẫn rỗng: chính giá trị đó. */
export function getPath(value: unknown, path: string): unknown {
  if (!path) return value
  let current = value
  for (const key of path.split('.')) {
    if (!isRecord(current) || !Object.hasOwn(current, key)) return undefined
    current = current[key]
  }
  return current
}

/** Tên các trường đọc được, kể cả trường lồng nhau; bỏ qua mảng. */
export function collectFields(record: DataRecord, depth = 1): string[] {
  return Object.entries(record).flatMap(([key, value]) => {
    if (!key || key.includes('.') || Array.isArray(value)) return []
    if (!isRecord(value)) return [key]
    return depth < MAX_DEPTH
      ? collectFields(value, depth + 1).map((child) => `${key}.${child}`)
      : []
  })
}
