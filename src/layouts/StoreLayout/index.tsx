import { useState } from 'react'
import { MenuOutlined } from '@ant-design/icons'
import { Drawer, Grid, Menu } from 'antd'
import { Link, Outlet, useLocation } from 'react-router'
import { AppButton, ThemeToggle } from '../../components'
import { pagePath, usePages } from '../../customPages'
import { getStorePages, useStore } from '../../store'
import { useStyles } from './style'

/** Khung cho khách, không cần đăng nhập. */
export function StoreLayout() {
  const { styles } = useStyles()
  const { settings } = useStore()
  const { pages } = usePages()
  const { pathname } = useLocation()
  const isMobile = Grid.useBreakpoint().md === false
  const [drawerOpen, setDrawerOpen] = useState(false)

  const { menu } = getStorePages(settings, pages)
  const renderMenu = (mode: 'horizontal' | 'inline') => (
    <Menu
      mode={mode}
      selectedKeys={[pathname]}
      onClick={() => setDrawerOpen(false)}
      items={menu.map((page) => ({
        key: pagePath(page),
        label: <Link to={pagePath(page)}>{page.title}</Link>,
      }))}
    />
  )

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.bar}>
          <Link to="/store" className={styles.brand}>
            {settings.name}
          </Link>
          <nav className={styles.nav} aria-label="Menu cửa hàng">
            {!isMobile && menu.length > 0 && renderMenu('horizontal')}
          </nav>
          <ThemeToggle />
          {isMobile && menu.length > 0 && (
            <AppButton
              type="text"
              icon={<MenuOutlined />}
              aria-label="Mở menu"
              onClick={() => setDrawerOpen(true)}
            />
          )}
        </div>
      </header>
      <Drawer
        title={settings.name}
        size={280}
        open={isMobile && drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        {renderMenu('inline')}
      </Drawer>
      <main className={styles.content}>
        <Outlet />
      </main>
      <footer className={styles.footer}>{settings.name}</footer>
    </div>
  )
}
