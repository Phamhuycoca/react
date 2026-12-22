import type { ComponentProps } from 'react'
import { Form } from 'antd'
import { useStyles } from './style'

export type AppFormProps<Values = unknown> = ComponentProps<
  typeof Form<Values>
>

/** Dùng cùng `Form.Item`, `Form.useForm`... của antd như bình thường. */
export function AppForm<Values = unknown>({
  className,
  layout = 'vertical',
  ...props
}: AppFormProps<Values>) {
  const { styles, cx } = useStyles()
  return (
    <Form<Values>
      {...props}
      layout={layout}
      className={cx(styles.root, className)}
    />
  )
}
