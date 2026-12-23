import { ScrollRestoration, useMatch } from 'react-router'
import { useAuth } from '../auth'
import { usePages } from '../customPages'
import { AdminLayout } from '../layouts/AdminLayout'
import { StoreLayout } from '../layouts/StoreLayout'
import { RequireAuth } from './guards'

/**
 * Trang công khai nằm trong khung cửa hàng; mọi trang khác cần đăng nhập và
 * nằm trong khung quản trị. Khách mở trang không tồn tại thì thấy 404 của
 * cửa hàng thay vì trang đăng nhập.
 */
export function AppFrame() {
  return (
    <>
      <Frame />
      {/* Trang mới mở từ đầu trang; bấm quay lại thì về chỗ cũ. */}
      <ScrollRestoration />
    </>
  )
}

function Frame() {
  const slug = useMatch('/p/:slug')?.params.slug
  const { pages } = usePages()
  const { user } = useAuth()

  if (slug !== undefined) {
    const page = pages.find((item) => item.slug === slug)
    if (page ? page.visibility === 'public' : !user) return <StoreLayout />
  }
  return (
    <RequireAuth>
      <AdminLayout />
    </RequireAuth>
  )
}
