import { expect, it } from 'vitest'
import type { CustomPage } from '../customPages'
import { getStorePages, parseSettings } from './storeSettings'

const page = (id: string, visibility: CustomPage['visibility']): CustomPage => ({
  id, title: id, slug: id, visibility, roles: [], blocks: [],
})

it('dữ liệu hỏng hoặc chưa lưu thì dùng mặc định', () => {
  const initial = { name: 'Cửa hàng', homePageId: '', menuPageIds: [] }
  for (const text of [null, '{hỏng', '5', '{"name":" ","menuPageIds":[1]}']) {
    expect(parseSettings(text)).toEqual(initial)
  }
})

it('giữ thứ tự menu, bỏ trang đã xóa và trang không công khai', () => {
  const pages = [page('a', 'public'), page('b', 'roles'), page('c', 'public')]
  const result = getStorePages(
    { name: 'X', homePageId: 'b', menuPageIds: ['c', 'gone', 'b', 'a'] },
    pages,
  )
  expect(result.home).toBeUndefined()
  expect(result.menu.map(({ id }) => id)).toEqual(['c', 'a'])
})
