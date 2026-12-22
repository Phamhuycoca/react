import type { Ref } from 'react'
import { Select, type RefSelectProps, type SelectProps } from 'antd'
import { useStyles } from './style'

type DefaultOption = NonNullable<SelectProps['options']>[number]

export type AppSelectProps<
  Value = unknown,
  Option extends DefaultOption = DefaultOption,
> = SelectProps<Value, Option> & { ref?: Ref<RefSelectProps> }

export function AppSelect<
  Value = unknown,
  Option extends DefaultOption = DefaultOption,
>({ className, ...props }: AppSelectProps<Value, Option>) {
  const { styles, cx } = useStyles()
  return (
    <Select<Value, Option> {...props} className={cx(styles.root, className)} />
  )
}
