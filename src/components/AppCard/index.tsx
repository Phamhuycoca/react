import type { ComponentProps } from 'react'
import { Card } from 'antd'
import { useStyles } from './style'

export type AppCardProps = ComponentProps<typeof Card>

export function AppCard({ className, ...props }: AppCardProps) {
  const { styles, cx } = useStyles()
  return <Card {...props} className={cx(styles.root, className)} />
}
