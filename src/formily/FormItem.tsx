import type { ReactNode } from 'react'
import { Form } from 'antd'

export interface FormItemProps {
  label?: ReactNode
  htmlFor?: string
  required?: boolean
  extra?: ReactNode
  error?: string
  children?: ReactNode
}

/** `Form.Item` của antd, nhận lỗi từ Formily thay vì từ Form của antd. */
export function FormItem({ error, ...props }: FormItemProps) {
  return (
    <Form.Item
      {...props}
      validateStatus={error ? 'error' : undefined}
      help={error || undefined}
    />
  )
}
