import { describe, expect, it } from 'vitest'
import type { DataSource } from '../dataSources'
import { createBlock, getBlockError, withDefaults } from './blocks'
import { clearStaleFields } from './fields'
import { formatPrice, toText } from './format'
import { resolveLink } from './links'
import { parsePages } from './pageStorage'
import type { Block, BlockType, CustomPage } from './types'
import {
  getBlockWarnings,
  pagesBrokenBySource,
  pagesLinkingTo,
  pagesUsingSource,
} from './usage'
import { blockDefinitions } from './blocks'

const source = (over: Partial<DataSource> = {}): DataSource => ({
  id: 's-list',
  name: 'Danh sách',
  kind: 'list',
  url: '/mock/products',
  dataPath: 'data.items',
  sampleParams: {},
  fields: ['id', 'name', 'price'],
  ...over,
})
const itemSource = source({ id: 's-item', kind: 'item', url: '/mock/products/{id}' })
const sources = [source(), itemSource]

const block = (type: BlockType, props: Record<string, string>): Block => {
  const base = createBlock(type)
  return { ...base, props: { ...base.props, ...props } }
}
const page = (id: string, blocks: Block[], over: Partial<CustomPage> = {}): CustomPage => ({
  id,
  title: `Trang ${id}`,
  slug: id,
  visibility: 'public',
  roles: [],
  blocks,
  ...over,
})

const grid = block('products', {
  sourceId: 's-list',
  titleField: 'name',
  priceField: 'price',
  target: 'page',
  pageId: 'detail',
  param: 'id',
  paramField: 'id',
})
const detail = page('detail', [
  block('product', { sourceId: 's-item', titleField: 'name' }),
])
const home = page('home', [grid])
const pages = [home, detail]
const context = { sources, pages }

describe('đọc trang đã lưu', () => {
  it('trang cũ không tự thành công khai, khối liên kết cũ vẫn dùng địa chỉ', () => {
    const [old] = parsePages(
      JSON.stringify([
        {
          id: 'a',
          title: 'A',
          slug: 'a',
          roles: ['viewer'],
          blocks: [
            { id: 'b', type: 'link', width: 'third', props: { label: 'X', url: '/members' } },
          ],
        },
      ]),
    )
    expect(old.visibility).toBe('roles')
    expect(old.roles).toEqual(['viewer'])
    expect(withDefaults(old.blocks[0]).target).toBe('url')
    expect(resolveLink(withDefaults(old.blocks[0]), [])).toBe('/members')
    expect(getBlockError(old.blocks[0], { sources: [], pages: [] })).toBeNull()
  })

  it('giữ trang công khai; giá trị lạ là theo vai trò; dữ liệu hỏng là rỗng', () => {
    const base = { id: 'a', title: 'A', slug: 'a' }
    expect(parsePages(JSON.stringify([{ ...base, visibility: 'public' }]))[0].visibility).toBe('public')
    expect(parsePages(JSON.stringify([{ ...base, visibility: 'x' }]))[0].visibility).toBe('roles')
    expect(parsePages('{hỏng')).toEqual([])
    expect(parsePages(null)).toEqual([])
  })
})

describe('liên kết', () => {
  it('theo mã trang, có mã hóa tham số', () => {
    expect(resolveLink({ target: 'page', pageId: 'detail' }, pages, { id: 'a&b' })).toBe('/p/detail?id=a%26b')
    expect(resolveLink({ target: 'page', pageId: 'detail' }, pages)).toBe('/p/detail')
  })
  it('trang đã xóa hoặc địa chỉ không an toàn thì null', () => {
    expect(resolveLink({ target: 'page', pageId: 'gone' }, pages)).toBeNull()
    expect(resolveLink({ target: 'url', url: 'javascript:alert(1)' }, pages)).toBeNull()
    expect(resolveLink({ target: 'none', url: '/a' }, pages)).toBeNull()
  })
})

describe('kiểm tra khối', () => {
  it('khối nối đúng thì không lỗi', () => {
    expect(getBlockError(grid, context)).toBeNull()
    expect(getBlockError(detail.blocks[0], context)).toBeNull()
  })
  it('chưa chọn nguồn, nguồn sai loại, trường hoặc trang đã mất thì lỗi', () => {
    const change = (props: Record<string, string>) =>
      getBlockError({ ...grid, props: { ...grid.props, ...props } }, context)
    expect(getBlockError(createBlock('products'), context)).not.toBeNull()
    expect(change({ sourceId: 's-item' })).not.toBeNull()
    expect(change({ titleField: 'gone' })).not.toBeNull()
    expect(change({ pageId: 'gone' })).not.toBeNull()
    expect(change({ param: 'a b' })).not.toBeNull()
  })
  it('không kiểm tra ô đang ẩn', () => {
    const props = { ...grid.props, target: 'none', pageId: 'gone', param: '' }
    expect(getBlockError({ ...grid, props }, context)).toBeNull()
  })
  it('đổi nguồn thì chỉ xóa trường không có trong nguồn mới', () => {
    const other = source({ id: 's2', fields: ['id', 'name'] })
    const next = clearStaleFields(
      blockDefinitions.products.fields,
      grid.props,
      { ...grid.props, sourceId: 's2' },
      { pages, sources: [...sources, other] },
    )
    expect(next).toMatchObject({ titleField: 'name', priceField: '', paramField: 'id', pageId: 'detail' })
  })
})

describe('cảnh báo và nơi sử dụng', () => {
  it('trang công khai trỏ tới trang theo vai trò', () => {
    const hidden = { ...detail, visibility: 'roles' as const }
    expect(getBlockWarnings(grid, home, { sources, pages: [home, hidden] })).toHaveLength(1)
    expect(getBlockWarnings(grid, home, context)).toEqual([])
  })
  it('trang đích không dùng tham số được gửi', () => {
    const wrong = { ...grid, props: { ...grid.props, param: 'ma' } }
    expect(getBlockWarnings(wrong, home, context)).toHaveLength(1)
  })
  it('tìm trang dùng nguồn và trang trỏ tới', () => {
    expect(pagesUsingSource(pages, 's-list')).toEqual([home])
    expect(pagesLinkingTo(pages, 'detail')).toEqual([home])
    expect(pagesLinkingTo(pages, 'home')).toEqual([])
  })
  it('sửa nguồn: chỉ nêu trang bị hỏng thêm', () => {
    const broken = (next: DataSource) => pagesBrokenBySource(pages, sources, next)
    expect(broken(source({ url: 'https://api.example.com/p' }))).toEqual([])
    expect(broken(source({ fields: ['id', 'price'] }))).toEqual([home])
    expect(broken(source({ kind: 'item' }))).toEqual([home])
    expect(broken({ ...itemSource, url: '/mock/products/{ma}' })).toEqual([home, detail])
  })
})

describe('hiển thị giá trị', () => {
  it('giá số theo VND, giá chữ giữ nguyên, thiếu thì rỗng', () => {
    expect(formatPrice(199000).replace(/\s/g, ' ')).toBe('199.000 ₫')
    expect(formatPrice('Liên hệ')).toBe('Liên hệ')
    expect(formatPrice(null)).toBe('')
  })
  it('không hiện [object Object]', () => {
    expect(toText({})).toBe('')
    expect(toText(0)).toBe('0')
  })
})
