import { useContext } from 'react'
import { Alert, Empty, Skeleton } from 'antd'
import { AppButton } from '../components'
import type { RecordsState } from '../dataSources'
import { PreviewContext } from './preview'

interface SourceStatusProps {
  state: Exclude<RecordsState, { status: 'ready' }>
  /** Nội dung khi thiếu tham số. */
  missingText: string
  /** Với một mục, 404 nghĩa là không có mục đó chứ không phải API hỏng. */
  notFoundAsMissing?: boolean
}

/** Phần hiển thị chung khi chưa có dữ liệu. */
export function SourceStatus({
  state,
  missingText,
  notFoundAsMissing = false,
}: SourceStatusProps) {
  const preview = useContext(PreviewContext)
  if (state.status === 'loading') return <Skeleton active />
  if (
    state.status === 'missing' ||
    (notFoundAsMissing && state.error.status === 404)
  ) {
    return <Empty description={missingText} />
  }
  return (
    <Alert
      showIcon
      type="error"
      title="Không tải được dữ liệu"
      // Chi tiết kỹ thuật chỉ có ích cho người dựng trang.
      description={preview ? state.error.message : undefined}
      action={
        <AppButton size="small" onClick={state.retry}>
          Thử lại
        </AppButton>
      }
    />
  )
}
