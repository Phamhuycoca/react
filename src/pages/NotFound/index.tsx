import { Result } from 'antd'
import { useNavigate } from 'react-router'
import { AppButton } from '../../components'

interface NotFoundPageProps {
  /** Nơi nút quay lại dẫn tới. */
  home?: { path: string; label: string }
}

export function NotFoundPage({
  home = { path: '/', label: 'Về trang tổng quan' },
}: NotFoundPageProps) {
  const navigate = useNavigate()
  return (
    <Result
      status="404"
      title="404"
      subTitle="Trang này không tồn tại."
      extra={
        <AppButton type="primary" onClick={() => navigate(home.path)}>
          {home.label}
        </AppButton>
      }
    />
  )
}
