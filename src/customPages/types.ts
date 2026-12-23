import type { Role } from '../auth'

export const blockTypes = [
  'heading',
  'paragraph',
  'stat',
  'alert',
  'link',
  'members',
  'banner',
  'products',
  'product',
] as const
export type BlockType = (typeof blockTypes)[number]

export const blockWidths = ['third', 'half', 'twoThirds', 'full'] as const
export type BlockWidth = (typeof blockWidths)[number]

export const visibilities = ['public', 'roles'] as const
export type Visibility = (typeof visibilities)[number]

export interface Block {
  id: string
  type: BlockType
  width: BlockWidth
  /** Nội dung của khối; các trường được khai báo trong blocks.tsx. */
  props: Record<string, string>
}

export interface CustomPage {
  id: string
  title: string
  slug: string
  /** `public`: ai cũng xem được, không cần đăng nhập. */
  visibility: Visibility
  /**
   * Vai trò được xem khi `visibility` là `roles`. Người có quyền
   * `pages.manage` luôn xem được.
   */
  roles: Role[]
  blocks: Block[]
}

export function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

export function pagePath(page: Pick<CustomPage, 'slug'>): string {
  return `/p/${page.slug}`
}
