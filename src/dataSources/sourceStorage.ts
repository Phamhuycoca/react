import { isRecord } from '../storage/isRecord'
import { sourceKinds, type DataSource } from './types'

/**
 * Lưu nguồn dữ liệu trong trình duyệt. Khi có máy chủ, thay các hàm trong
 * file này bằng lời gọi API.
 */
export const SOURCES_KEY = 'app.dataSources'

const fields = ['id', 'name', 'price', 'image', 'description', 'category.name']

/** Có sẵn ở lần chạy đầu tiên. */
const initialSources: DataSource[] = [
  {
    id: 'mock-products',
    name: 'Danh sách sản phẩm (giả)',
    kind: 'list',
    url: '/mock/products',
    dataPath: 'data.items',
    sampleParams: {},
    fields,
  },
  {
    id: 'mock-product',
    name: 'Chi tiết sản phẩm (giả)',
    kind: 'item',
    url: '/mock/products/{id}',
    dataPath: 'data',
    sampleParams: { id: '1' },
    fields,
  },
]

function parseSource(value: unknown): DataSource | null {
  if (
    !isRecord(value) ||
    typeof value.id !== 'string' ||
    typeof value.name !== 'string' ||
    typeof value.url !== 'string'
  ) {
    return null
  }
  const kind = sourceKinds.find((item) => item === value.kind)
  if (!kind) return null
  const params = isRecord(value.sampleParams)
    ? Object.entries(value.sampleParams)
    : []
  return {
    id: value.id,
    name: value.name,
    kind,
    url: value.url,
    dataPath: typeof value.dataPath === 'string' ? value.dataPath : '',
    sampleParams: Object.fromEntries(
      params.filter((entry): entry is [string, string] =>
        typeof entry[1] === 'string',
      ),
    ),
    fields: Array.isArray(value.fields)
      ? value.fields.filter((field) => typeof field === 'string')
      : [],
  }
}

/** `null` là chưa từng lưu. */
export function parseSources(text: string | null): DataSource[] {
  if (text === null) return initialSources
  try {
    const value: unknown = JSON.parse(text)
    return Array.isArray(value)
      ? value.map(parseSource).filter((source) => source !== null)
      : []
  } catch {
    return []
  }
}

export function loadSources(): DataSource[] {
  try {
    return parseSources(localStorage.getItem(SOURCES_KEY))
  } catch {
    return initialSources
  }
}

/** Có thể ném lỗi khi bộ nhớ trình duyệt đầy hoặc bị chặn. */
export function storeSources(sources: DataSource[]) {
  localStorage.setItem(SOURCES_KEY, JSON.stringify(sources))
}
