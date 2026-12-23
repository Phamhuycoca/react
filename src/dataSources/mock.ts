/** API GIẢ cho địa chỉ bắt đầu bằng /mock/, chạy ngay trong trình duyệt. */
const DELAY = 300

const rows: [name: string, price: number, category: string, text: string][] = [
  ['Áo thun cotton', 199_000, 'Áo', 'Vải cotton dày vừa, thấm hút tốt, mặc hằng ngày.'],
  ['Áo sơ mi linen', 459_000, 'Áo', 'Vải linen thoáng nhẹ, hợp đi làm và đi chơi.'],
  ['Áo khoác gió', 690_000, 'Áo', 'Chống gió, chống mưa nhỏ, gấp gọn được.'],
  ['Quần jean ống đứng', 590_000, 'Quần', 'Jean co giãn nhẹ, phom đứng dễ phối đồ.'],
  ['Quần kaki', 420_000, 'Quần', 'Kaki mềm, ít nhăn, có bốn túi.'],
  ['Quần short thể thao', 250_000, 'Quần', 'Nhanh khô, có túi khóa kéo.'],
  ['Giày chạy bộ', 1_290_000, 'Giày', 'Đế êm, thân lưới thoáng khí.'],
  ['Giày da cổ thấp', 1_590_000, 'Giày', 'Da bò, đế cao su chống trơn.'],
  ['Dép quai ngang', 180_000, 'Giày', 'Nhẹ, đế chống trượt, dùng trong nhà và ngoài trời.'],
  ['Ba lô 20 lít', 750_000, 'Phụ kiện', 'Có ngăn laptop 15 inch và ngăn bình nước.'],
  ['Mũ lưỡi trai', 150_000, 'Phụ kiện', 'Khóa chỉnh cỡ phía sau.'],
  ['Thắt lưng da', 320_000, 'Phụ kiện', 'Da thật, mặt khóa kim loại.'],
]

const products = rows.map(([name, price, category, description], index) => ({
  id: index + 1,
  name,
  price,
  image: `/products/${index + 1}.svg`,
  description,
  category: { name: category },
}))

function wait(signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted()
    const onAbort = () => {
      clearTimeout(timer)
      reject(signal.reason)
    }
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', onAbort)
      resolve()
    }, DELAY)
    signal.addEventListener('abort', onAbort, { once: true })
  })
}

export async function mockRequest(
  url: string,
  signal: AbortSignal,
): Promise<{ status: number; body: unknown }> {
  await wait(signal)
  const { pathname } = new URL(url, 'http://mock.local')
  if (pathname === '/mock/products') {
    return { status: 200, body: { data: { items: products } } }
  }
  const id = /^\/mock\/products\/([^/]+)$/.exec(pathname)?.[1]
  const product = products.find((item) => String(item.id) === id)
  return product
    ? { status: 200, body: { data: product } }
    : { status: 404, body: null }
}
