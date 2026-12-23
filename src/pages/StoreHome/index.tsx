import { Empty } from 'antd'
import { Navigate } from 'react-router'
import { pagePath, usePages } from '../../customPages'
import { getStorePages, useStore } from '../../store'

export function StoreHomePage() {
  const { settings } = useStore()
  const { pages } = usePages()
  const { home } = getStorePages(settings, pages)
  return home ? (
    <Navigate to={pagePath(home)} replace />
  ) : (
    <Empty description="Cửa hàng chưa có trang chủ" />
  )
}
