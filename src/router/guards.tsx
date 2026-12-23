import { useState, type PropsWithChildren } from 'react'
import { Navigate, Outlet, useLocation, type Location } from 'react-router'
import { useAuth, type Permission } from '../auth'
import { ForbiddenPage } from '../pages/Forbidden'

/** Chưa đăng nhập thì chuyển sang /login và nhớ trang đang muốn vào. */
export function RequireAuth({ children }: PropsWithChildren) {
  const { user } = useAuth()
  const location = useLocation()
  // Vừa đăng xuất thì không nhớ trang cũ: người đăng nhập sau có thể khác quyền.
  const [wasSignedIn] = useState(user !== null)
  if (!user) {
    const state = wasSignedIn ? null : { from: location }
    return <Navigate to="/login" replace state={state} />
  }
  return children
}

/** Thiếu quyền thì hiện trang 403 thay cho nội dung. */
export function RequirePermission({ permission }: { permission: Permission }) {
  const { can } = useAuth()
  return can(permission) ? <Outlet /> : <ForbiddenPage />
}

/** Đã đăng nhập thì quay lại trang muốn vào trước đó, hoặc trang chủ. */
export function GuestOnly() {
  const { user } = useAuth()
  const { state } = useLocation() as Location<{ from?: Location } | null>
  if (user) return <Navigate to={state?.from ?? '/'} replace />
  return <Outlet />
}
