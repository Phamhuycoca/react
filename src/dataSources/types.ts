export const sourceKinds = ['list', 'item'] as const
export type SourceKind = (typeof sourceKinds)[number]

export interface DataSource {
  id: string
  name: string
  kind: SourceKind
  /** Có thể chứa tham số, ví dụ /mock/products/{id}. */
  url: string
  /** Chỗ chứa dữ liệu trong phản hồi, ví dụ data.items. Rỗng: cả phản hồi. */
  dataPath: string
  /** Giá trị dùng khi thử gọi và khi xem trước trong trình sửa trang. */
  sampleParams: Record<string, string>
  /** Các trường tìm được khi thử gọi, ví dụ category.name. */
  fields: string[]
}

export type DataRecord = Record<string, unknown>
