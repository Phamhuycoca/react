import type { ComponentProps } from 'react'
import { Tag } from 'antd'
import { useStyles } from './style'

export type AppTagProps = ComponentProps<typeof Tag>

export function AppTag({ className, ...props }: AppTagProps) {
  const { styles, cx } = useStyles()
  return <Tag {...props} className={cx(styles.root, className)} />
}
