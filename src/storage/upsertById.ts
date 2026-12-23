/** Thay phần tử cùng id, hoặc thêm vào cuối. */
export function upsertById<Item extends { id: string }>(
  items: Item[],
  item: Item,
): Item[] {
  return items.some(({ id }) => id === item.id)
    ? items.map((current) => (current.id === item.id ? item : current))
    : [...items, item]
}
