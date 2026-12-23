import { useEffect, useEffectEvent, useState } from 'react'
import { createForm, onFormValuesChange } from '@formily/core'
import { FormProvider } from '@formily/react'
import {
  clearStaleFields,
  type BlockField,
  type BlockProps,
  type FieldContext,
} from '../customPages/fields'
import { SchemaField } from './SchemaField'
import { toSettingsSchema } from './settingsSchema'

interface SettingsFormProps {
  fields: BlockField[]
  /** Chỉ nạp vào form lúc mở; đổi `key` để nạp giá trị khác. */
  values: BlockProps
  context: FieldContext
  onChange: (values: BlockProps) => void
}

const isSame = (a: BlockProps, b: BlockProps) =>
  Object.keys({ ...a, ...b }).every((key) => a[key] === b[key])

export function SettingsForm({
  fields,
  values,
  context,
  onChange,
}: SettingsFormProps) {
  const create = () => ({
    fields,
    context,
    form: createForm<BlockProps>({ values: { ...values } }),
    schema: toSettingsSchema(fields, context),
  })
  // Formily giữ quy tắc của ô đã tạo, nên khi danh sách nguồn hoặc trang đổi
  // (ví dụ sửa ở tab khác) phải tạo form mới từ giá trị hiện tại.
  const [current, setCurrent] = useState(create)
  if (current.context !== context || current.fields !== fields) {
    setCurrent(create())
  }
  const { form, schema } = current

  const emit = useEffectEvent((next: BlockProps) => {
    if (isSame(values, next)) return
    const cleaned = clearStaleFields(fields, values, next, context)
    // setValues làm sự kiện này chạy lại với giá trị đã dọn.
    if (isSame(cleaned, next)) onChange(next)
    else form.setValues(cleaned)
  })

  useEffect(() => {
    form.addEffects('settings', () => {
      onFormValuesChange(({ values: next }) => {
        emit({ ...next })
      })
    })
    return () => form.removeEffects('settings')
  }, [form])

  // Chạy sau khi giá trị mới đã hiển thị, để kiểm tra cả ô vừa hiện ra.
  // Lỗi được báo bằng `selfErrors`, không cần kết quả của promise.
  useEffect(() => {
    form.validate().catch(() => {})
  }, [form, values])

  return (
    <FormProvider form={form}>
      <SchemaField schema={schema} />
    </FormProvider>
  )
}
