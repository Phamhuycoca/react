import { Result } from 'antd'
import { useNavigate } from 'react-router'
import { AppButton } from '../../components'

export function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <Result
      status="404"
      title="404"
      subTitle="Trang này không tồn tại."
      extra={
        <AppButton type="primary" onClick={() => navigate('/')}>
          Về trang tổng quan
        </AppButton>
      }
    />
  )
}
