import { Modal, type ModalProps } from 'antd'
import { useStyles } from './style'

export type AppModalProps = ModalProps

export function AppModal({ className, ...props }: AppModalProps) {
  const { styles, cx } = useStyles()
  return <Modal {...props} className={cx(styles.root, className)} />
}
