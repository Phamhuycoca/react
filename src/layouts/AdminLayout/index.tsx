import { useState } from 'react'
import {
  FileTextOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Drawer, Dropdown, Grid, Layout, Menu } from 'antd'
import { Link, Outlet, useLocation } from 'react-router'
import { useAuth } from '../../auth'
import { AppButton, ThemeToggle } from '../../components'
import { pagePath, useCanViewPage, usePages } from '../../customPages'
import { findMenuEntry, menuEntries, type MenuEntry } from '../menu'
import { useStyles } from './style'

export function AdminLayout() {
  const { styles } = useStyles()
  const { user, can, logout } = useAuth()
  const { pathname } = useLocation()
  const isMobile = Grid.useBreakpoint().lg === false
  const [collapsed, setCollapsed] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const { pages } = usePages()
  const canViewPage = useCanViewPage()
  const pageEntries: MenuEntry[] = pages.filter(canViewPage).map((page) => ({
    path: pagePath(page),
    label: page.title,
    icon: <FileTextOutlined />,
  }))
  const current = findMenuEntry([...menuEntries, ...pageEntries], pathname)
  const toItem = ({ path, label, icon }: MenuEntry) => ({
    key: path,
    icon,
    label: <Link to={path}>{label}</Link>,
  })
  const menuItems = [
    ...menuEntries
      .filter(({ permission }) => !permission || can(permission))
      .map(toItem),
    ...(pageEntries.length > 0 ? [{ type: 'divider' as const }] : []),
    ...pageEntries.map(toItem),
  ]
  const menu = (
    <Menu
      mode="inline"
      className={styles.menu}
      items={menuItems}
      selectedKeys={current ? [current.path] : []}
      onClick={() => setDrawerOpen(false)}
    />
  )

  return (
    <Layout className={styles.root}>
      {isMobile ? (
        <Drawer
          title="Trang quản trị"
          placement="left"
          size={260}
          rootClassName={styles.drawer}
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
        >
          {menu}
        </Drawer>
      ) : (
        <Layout.Sider
          className={styles.sider}
          collapsible
          trigger={null}
          collapsed={collapsed}
          width={232}
        >
          <div className={styles.brand}>
            {collapsed ? 'QT' : 'Trang quản trị'}
          </div>
          {menu}
        </Layout.Sider>
      )}

      <Layout>
        <Layout.Header className={styles.header}>
          <AppButton
            type="text"
            aria-label="Đóng/mở menu"
            icon={
              isMobile || collapsed ? (
                <MenuUnfoldOutlined />
              ) : (
                <MenuFoldOutlined />
              )
            }
            onClick={() =>
              isMobile ? setDrawerOpen(true) : setCollapsed((value) => !value)
            }
          />
          <h1 className={styles.title}>
            {current?.label ?? 'Trang quản trị'}
          </h1>
          <ThemeToggle />
          <Dropdown
            trigger={['click']}
            menu={{
              items: [
                {
                  key: 'logout',
                  icon: <LogoutOutlined />,
                  label: 'Đăng xuất',
                  onClick: logout,
                },
              ],
            }}
          >
            <AppButton type="text" icon={<UserOutlined />} aria-label="Tài khoản">
              {isMobile ? null : user?.name}
            </AppButton>
          </Dropdown>
        </Layout.Header>
        <Layout.Content className={styles.content}>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  )
}
