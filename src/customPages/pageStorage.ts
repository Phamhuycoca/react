import { isRole } from '../auth/permissions'
import { isRecord } from '../storage/isRecord'
import {
  blockTypes,
  blockWidths,
  visibilities,
  type Block,
  type CustomPage,
} from './types'

/**
 * Lưu trang trong trình duyệt. Khi có máy chủ, thay các hàm trong file này
 * bằng lời gọi API.
 */
export const PAGES_KEY = 'app.pages'

function parseBlock(value: unknown): Block | null {
  if (!isRecord(value) || typeof value.id !== 'string') return null
  const type = blockTypes.find((item) => item === value.type)
  if (!type) return null
  const props = isRecord(value.props) ? Object.entries(value.props) : []
  return {
    id: value.id,
    type,
    width: blockWidths.find((item) => item === value.width) ?? 'full',
    props: Object.fromEntries(
      props.filter((entry): entry is [string, string] =>
        typeof entry[1] === 'string',
      ),
    ),
  }
}

function parsePage(value: unknown): CustomPage | null {
  if (
    !isRecord(value) ||
    typeof value.id !== 'string' ||
    typeof value.title !== 'string' ||
    typeof value.slug !== 'string'
  ) {
    return null
  }
  return {
    id: value.id,
    title: value.title,
    slug: value.slug,
    // Trang lưu trước khi có trường này không được tự thành công khai.
    visibility: visibilities.find((item) => item === value.visibility) ?? 'roles',
    roles: Array.isArray(value.roles) ? value.roles.filter(isRole) : [],
    blocks: Array.isArray(value.blocks)
      ? value.blocks.map(parseBlock).filter((block) => block !== null)
      : [],
  }
}

export function parsePages(text: string | null): CustomPage[] {
  try {
    const value: unknown = JSON.parse(text ?? '[]')
    return Array.isArray(value)
      ? value.map(parsePage).filter((page) => page !== null)
      : []
  } catch {
    return []
  }
}

export function loadPages(): CustomPage[] {
  try {
    return parsePages(localStorage.getItem(PAGES_KEY))
  } catch {
    return []
  }
}

/** Có thể ném lỗi khi bộ nhớ trình duyệt đầy hoặc bị chặn. */
export function storePages(pages: CustomPage[]) {
  localStorage.setItem(PAGES_KEY, JSON.stringify(pages))
}
