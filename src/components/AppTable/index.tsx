import type { ComponentRef, Ref } from 'react'
import { Table, type TableProps } from 'antd'
import { useStyles } from './style'

export type AppTableProps<Row extends object> = TableProps<Row> & {
  ref?: Ref<ComponentRef<typeof Table>>
}

export function AppTable<Row extends object>({
  className,
  ...props
}: AppTableProps<Row>) {
  const { styles, cx } = useStyles()
  return <Table<Row> {...props} className={cx(styles.root, className)} />
}
