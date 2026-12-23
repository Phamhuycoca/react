const vnd = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
})

/** Chỉ hiện giá trị đơn; object, mảng, null và thiếu đều thành rỗng. */
export function toText(value: unknown): string {
  return ['string', 'number', 'boolean'].includes(typeof value)
    ? String(value)
    : ''
}

export function formatPrice(value: unknown): string {
  return typeof value === 'number' ? vnd.format(value) : toText(value)
}
