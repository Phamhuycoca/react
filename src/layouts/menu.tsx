import type { ReactNode } from 'react'
import {
  ApiOutlined,
  AppstoreOutlined,
  DashboardOutlined,
  LayoutOutlined,
  ShopOutlined,
  TeamOutlined,
} from '@ant-design/icons'
import type { Permission } from '../auth'

export interface MenuEntry {
  path: string
  label: string
  icon: ReactNode
  /** Bỏ trống: ai đăng nhập cũng thấy. */
  permission?: Permission
}

export const menuEntries: MenuEntry[] = [
  { path: '/', label: 'Tổng quan', icon: <DashboardOutlined /> },
  {
    path: '/members',
    label: 'Thành viên',
    icon: <TeamOutlined />,
    permission: 'members.view',
  },
  {
    path: '/components',
    label: 'Component',
    icon: <AppstoreOutlined />,
    permission: 'components.view',
  },
  {
    path: '/pages',
    label: 'Quản lý trang',
    icon: <LayoutOutlined />,
    permission: 'pages.manage',
  },
  {
    path: '/data-sources',
    label: 'Nguồn dữ liệu',
    icon: <ApiOutlined />,
    permission: 'pages.manage',
  },
  {
    path: '/store-settings',
    label: 'Cài đặt cửa hàng',
    icon: <ShopOutlined />,
    permission: 'pages.manage',
  },
]

/** Mục menu ứng với đường dẫn, kể cả trang con như /members/1. */
export function findMenuEntry(
  entries: MenuEntry[],
  pathname: string,
): MenuEntry | undefined {
  return entries.find(({ path }) =>
    path === '/'
      ? pathname === '/'
      : pathname === path || pathname.startsWith(`${path}/`),
  )
}
