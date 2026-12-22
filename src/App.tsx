import { App as AntdApp, ConfigProvider } from 'antd'
import viVN from 'antd/locale/vi_VN'
import { ThemeProvider } from 'antd-style'
import { RouterProvider } from 'react-router/dom'
import { AuthProvider } from './auth'
import { PagesProvider } from './customPages'
import { router } from './router'
import { getThemeConfig, GlobalStyle } from './theme'

export default function App() {
  return (
    <ConfigProvider locale={viVN}>
      <ThemeProvider defaultThemeMode="light" theme={getThemeConfig}>
        <GlobalStyle />
        <AntdApp>
          <AuthProvider>
            <PagesProvider>
              <RouterProvider router={router} />
            </PagesProvider>
          </AuthProvider>
        </AntdApp>
      </ThemeProvider>
    </ConfigProvider>
  )
}
