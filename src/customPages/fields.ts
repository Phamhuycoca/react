import type { DataSource } from '../dataSources'
import type { CustomPage } from './types'

export type BlockProps = Record<string, string>

/** Dữ liệu bên ngoài khối mà danh sách chọn và quy tắc kiểm tra cần tới. */
export interface FieldContext {
  sources: DataSource[]
  pages: CustomPage[]
}

export interface FieldOption {
  value: string
  label: string
}

export interface BlockField {
  name: string
  label: string
  kind: 'text' | 'textarea' | 'select'
  help?: string
  options?:
    | FieldOption[]
    | ((props: BlockProps, context: FieldContext) => FieldOption[])
  required?: boolean
  /** Ô đang ẩn không bị kiểm tra và giữ nguyên giá trị. */
  visible?: (props: BlockProps) => boolean
  /** Trả về lỗi, hoặc null nếu hợp lệ. Không gọi khi giá trị rỗng. */
  validate?: (value: string) => string | null
  /** Khi trường này đổi, xóa giá trị không còn trong danh sách chọn. */
  dependsOn?: string
}

export function isFieldVisible(field: BlockField, props: BlockProps): boolean {
  return field.visible?.(props) ?? true
}

export function getFieldOptions(
  { options = [] }: BlockField,
  props: BlockProps,
  context: FieldContext,
): FieldOption[] {
  return typeof options === 'function' ? options(props, context) : options
}

/** Dùng chung cho bảng cài đặt Formily và lúc Lưu trang. */
export function getFieldError(
  field: BlockField,
  props: BlockProps,
  context: FieldContext,
): string | null {
  if (!isFieldVisible(field, props)) return null
  const value = props[field.name] ?? ''
  if (!value.trim()) return field.required ? 'Không được để trống.' : null
  if (
    field.kind === 'select' &&
    !getFieldOptions(field, props, context).some((item) => item.value === value)
  ) {
    return 'Lựa chọn này không còn dùng được, hãy chọn lại.'
  }
  return field.validate?.(value) ?? null
}

export function clearStaleFields(
  fields: BlockField[],
  previous: BlockProps,
  next: BlockProps,
  context: FieldContext,
): BlockProps {
  const stale = fields.filter(
    (field) =>
      field.dependsOn !== undefined &&
      previous[field.dependsOn] !== next[field.dependsOn] &&
      next[field.name] &&
      !getFieldOptions(field, next, context).some(
        ({ value }) => value === next[field.name],
      ),
  )
  return { ...next, ...Object.fromEntries(stale.map(({ name }) => [name, ''])) }
}
