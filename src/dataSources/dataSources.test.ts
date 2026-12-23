import { afterEach, describe, expect, it, vi } from 'vitest'
import { collectFields, getPath } from './records'
import { fetchRecords, SourceError } from './request'
import { parseSources } from './sourceStorage'
import { buildUrl, getParamNames, isValidSourceUrl } from './template'

const signal = () => new AbortController().signal

describe('tham số trong địa chỉ', () => {
  it('liệt kê tham số, không lặp', () => {
    expect(getParamNames('/a/{id}?x={id}&y={page}')).toEqual(['id', 'page'])
    expect(getParamNames('/a')).toEqual([])
  })

  it('thay tham số có mã hóa', () => {
    expect(buildUrl('/a/{id}', { id: '3' })).toBe('/a/3')
    expect(buildUrl('/a/{id}', { id: 'x/../y?z=1' })).toBe(
      '/a/x%2F..%2Fy%3Fz%3D1',
    )
  })

  it('thiếu tham số hoặc tham số đổi được đường dẫn thì trả null', () => {
    expect(buildUrl('/a/{id}', {})).toBeNull()
    expect(buildUrl('/a/{id}', { id: '' })).toBeNull()
    expect(buildUrl('/a/{id}', { id: '..' })).toBeNull()
    expect(buildUrl('/a/{id}', { id: '.' })).toBeNull()
    expect(buildUrl('/a/{toString}', {})).toBeNull()
  })

  it('chặn địa chỉ không an toàn và tham số nằm trong tên miền', () => {
    expect(isValidSourceUrl('/mock/products/{id}')).toBe(true)
    expect(isValidSourceUrl('https://api.example.com/p/{id}')).toBe(true)
    expect(isValidSourceUrl('https://{host}/p')).toBe(false)
    expect(isValidSourceUrl('javascript:alert(1)')).toBe(false)
    expect(isValidSourceUrl('//evil.example')).toBe(false)
  })
})

describe('đọc trường', () => {
  it('lấy trường lồng nhau, bỏ qua mảng', () => {
    expect(
      collectFields({ id: 1, category: { name: 'Áo' }, tags: ['a'], note: null }),
    ).toEqual(['id', 'category.name', 'note'])
  })

  it('không đọc thuộc tính kế thừa, không lỗi khi thiếu', () => {
    expect(getPath({ a: { b: 1 } }, 'a.b')).toBe(1)
    expect(getPath({ a: null }, 'a.b')).toBeUndefined()
    expect(getPath({}, 'constructor.name')).toBeUndefined()
  })
})

describe('gọi dữ liệu', () => {
  afterEach(() => vi.unstubAllGlobals())
  const stubFetch = (body: unknown, status = 200) => {
    const mock = vi.fn(async () => new Response(JSON.stringify(body), { status }))
    vi.stubGlobal('fetch', mock)
    return mock
  }

  it('đọc dữ liệu giả', async () => {
    const list = await fetchRecords(
      { url: '/mock/products', kind: 'list', dataPath: 'data.items' },
      signal(),
    )
    expect(list).toHaveLength(12)
    const [item] = await fetchRecords(
      { url: '/mock/products/3', kind: 'item', dataPath: 'data' },
      signal(),
    )
    expect(item.id).toBe(3)
  })

  it('sai mã sản phẩm thì báo 404', async () => {
    await expect(
      fetchRecords(
        { url: '/mock/products/999', kind: 'item', dataPath: 'data' },
        signal(),
      ),
    ).rejects.toMatchObject({ status: 404 })
  })

  it('API thật: chỉ GET, không gửi cookie, bỏ phần tử sai kiểu', async () => {
    const mock = stubFetch([{ id: 1 }, null, 'x'])
    await expect(
      fetchRecords(
        { url: 'https://api.example.com/p', kind: 'list', dataPath: '' },
        signal(),
      ),
    ).resolves.toEqual([{ id: 1 }])
    expect(mock).toHaveBeenCalledWith(
      'https://api.example.com/p',
      expect.objectContaining({ method: 'GET', credentials: 'omit' }),
    )
  })

  it.each([null, 'chữ', { data: null }, { data: 'x' }])(
    'cấu trúc sai %j thì báo lỗi hiển thị được',
    async (body) => {
      stubFetch(body)
      const request = { url: 'https://a.example', dataPath: 'data' }
      for (const kind of ['list', 'item'] as const) {
        await expect(
          fetchRecords({ ...request, kind }, signal()),
        ).rejects.toBeInstanceOf(SourceError)
      }
    },
  )

  it('mã lỗi HTTP, mất mạng và phản hồi không phải JSON đều là SourceError', async () => {
    const request = { url: 'https://a.example', kind: 'list', dataPath: '' } as const
    stubFetch({}, 500)
    await expect(fetchRecords(request, signal())).rejects.toBeInstanceOf(SourceError)
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('x') }))
    await expect(fetchRecords(request, signal())).rejects.toBeInstanceOf(SourceError)
    vi.stubGlobal('fetch', vi.fn(async () => new Response('<html>')))
    await expect(fetchRecords(request, signal())).rejects.toBeInstanceOf(SourceError)
  })
})

describe('đọc nguồn đã lưu', () => {
  it('lần đầu có hai nguồn mẫu; đã xóa hết thì không tạo lại', () => {
    expect(parseSources(null).map(({ kind }) => kind)).toEqual(['list', 'item'])
    expect(parseSources('[]')).toEqual([])
  })

  it('dữ liệu hỏng không làm lỗi', () => {
    expect(parseSources('{hỏng')).toEqual([])
    expect(parseSources('[null, {"id":1}, 5]')).toEqual([])
  })
})
