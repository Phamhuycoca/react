import type { ComponentProps } from 'react'
import { Input } from 'antd'
import { useStyles } from './style'

export type AppInputProps = ComponentProps<typeof Input>
export type AppPasswordProps = ComponentProps<typeof Input.Password>
export type AppTextAreaProps = ComponentProps<typeof Input.TextArea>

export function AppInput({ className, ...props }: AppInputProps) {
  const { styles, cx } = useStyles()
  return <Input {...props} className={cx(styles.root, className)} />
}

export function AppPassword({ className, ...props }: AppPasswordProps) {
  const { styles, cx } = useStyles()
  return <Input.Password {...props} className={cx(styles.root, className)} />
}

export function AppTextArea({ className, ...props }: AppTextAreaProps) {
  const { styles, cx } = useStyles()
  return <Input.TextArea {...props} className={cx(styles.root, className)} />
}
