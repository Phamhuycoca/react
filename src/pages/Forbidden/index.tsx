import { Result } from 'antd'
import { useNavigate } from 'react-router'
import { AppButton } from '../../components'

export function ForbiddenPage() {
  const navigate = useNavigate()
  return (
    <Result
      status="403"
      title="403"
      subTitle="Bạn không có quyền xem trang này."
      extra={
        <AppButton type="primary" onClick={() => navigate('/')}>
          Về trang tổng quan
        </AppButton>
      }
    />
  )
}
