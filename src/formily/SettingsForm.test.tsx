// @vitest-environment happy-dom
import { act, StrictMode, useEffect, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { blockDefinitions } from '../customPages/blocks'
import type { BlockProps, FieldContext } from '../customPages/fields'
import type { BlockType } from '../customPages/types'
import type { DataSource } from '../dataSources'
import { SettingsForm } from './SettingsForm'

const source = (id: string, fields: string[]): DataSource => ({
  id,
  name: `Nguồn ${id}`,
  kind: 'list',
  url: '/mock/products',
  dataPath: '',
  sampleParams: {},
  fields,
})
const context: FieldContext = {
  pages: [],
  sources: [source('a', ['name', 'price']), source('b', ['name'])],
}

let container: HTMLElement
let root: Root
const onChange = vi.fn()

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  onChange.mockReset()
  container = document.body.appendChild(document.createElement('div'))
  root = createRoot(container)
})
afterEach(async () => {
  await act(async () => root.unmount())
  container.remove()
})

let setContext: (context: FieldContext) => void
function Harness({ type, initial }: { type: BlockType; initial: BlockProps }) {
  const [values, setValues] = useState(initial)
  const [current, set] = useState(context)
  useEffect(() => {
    setContext = set
  }, [])
  return (
    <SettingsForm
      fields={blockDefinitions[type].fields}
      values={values}
      context={current}
      onChange={(next) => {
        onChange(next)
        setValues(next)
      }}
    />
  )
}

async function open(type: BlockType, props: BlockProps = {}) {
  const initial = { ...blockDefinitions[type].defaultProps, ...props }
  await act(async () =>
    root.render(
      <StrictMode>
        <Harness type={type} initial={initial} />
      </StrictMode>,
    ),
  )
}

const input = (name: string) =>
  container.querySelector<HTMLInputElement>(`#block-${name}`)

const hasError = (name: string) =>
  input(name)!.closest('[class*="form-item-has-error"]') !== null

async function type(name: string, value: string) {
  const element = input(name)!
  await act(async () => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value',
    )!.set!.call(element, value)
    element.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

async function choose(name: string, label: string) {
  await act(async () => {
    input(name)!.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
  })
  const option = [
    ...document.querySelectorAll<HTMLElement>('[class*="select-item-option"][title]'),
  ].findLast((item) => item.title === label)
  expect(option, `lựa chọn ${label}`).toBeDefined()
  await act(async () => option!.click())
}

it('mở ra thì không báo thay đổi', async () => {
  await open('link', { label: 'Xem', url: '/members' })
  expect(input('url')!.value).toBe('/members')
  expect(input('pageId')).toBeNull()
  expect(onChange).not.toHaveBeenCalled()
})

it('gõ thì báo giá trị mới và lỗi tiếng Việt', async () => {
  await open('link', { label: 'Xem', url: '/members' })
  await type('url', 'javascript:alert(1)')
  expect(onChange).toHaveBeenLastCalledWith(
    expect.objectContaining({ label: 'Xem', url: 'javascript:alert(1)' }),
  )
  expect(container.textContent).toContain('hoặc địa chỉ bắt đầu bằng https://')
  await type('url', '')
  expect(container.textContent).toContain('Không được để trống.')
  expect(hasError('url')).toBe(true)
  await type('url', '/a')
  // DOM giả không chạy hết hiệu ứng ẩn chữ, nên xem trạng thái của ô.
  expect(hasError('url')).toBe(false)
})

it('ô nút của banner chỉ hiện khi có chữ trên nút', async () => {
  await open('banner')
  expect(input('target')).toBeNull()
  await type('label', 'Mua ngay')
  expect(input('target')).not.toBeNull()
})

it('chọn nguồn mới hiện các trường; đổi nguồn thì xóa trường đã mất', async () => {
  await open('products')
  expect(input('titleField')).toBeNull()
  await choose('sourceId', 'Nguồn a')
  await choose('titleField', 'name')
  await choose('priceField', 'price')
  expect(onChange).toHaveBeenLastCalledWith(
    expect.objectContaining({ sourceId: 'a', titleField: 'name', priceField: 'price' }),
  )
  await choose('sourceId', 'Nguồn b')
  expect(onChange).toHaveBeenLastCalledWith(
    expect.objectContaining({ sourceId: 'b', titleField: 'name', priceField: '' }),
  )
})

it('nguồn bị xóa ở tab khác thì báo lỗi, giữ giá trị đang nhập', async () => {
  await open('products', { sourceId: 'a', titleField: 'name' })
  expect(container.textContent).not.toContain('không còn dùng được')
  await act(async () => setContext({ ...context, sources: [] }))
  expect(container.textContent).toContain('không còn dùng được')
  expect(onChange).not.toHaveBeenCalled()
})

it('ô bắt buộc vừa hiện ra cũng báo thiếu', async () => {
  await open('products')
  await choose('sourceId', 'Nguồn a')
  expect(hasError('sourceId')).toBe(false)
  expect(hasError('titleField')).toBe(true)
  await choose('target', 'Trang trong cửa hàng')
  expect(hasError('pageId')).toBe(true)
  expect(hasError('paramField')).toBe(true)
})
