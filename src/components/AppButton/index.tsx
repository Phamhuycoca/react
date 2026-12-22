import type { ComponentProps } from 'react'
import { Button } from 'antd'
import { useStyles } from './style'

export type AppButtonProps = ComponentProps<typeof Button>

export function AppButton({ className, ...props }: AppButtonProps) {
  const { styles, cx } = useStyles()
  return <Button {...props} className={cx(styles.root, className)} />
}
