import { App as AntdApp, ConfigProvider } from 'antd'
import viVN from 'antd/locale/vi_VN'
import { ThemeProvider } from 'antd-style'
import { RouterProvider } from 'react-router/dom'
import { AuthProvider } from './auth'
import { PagesProvider } from './customPages'
import { SourcesProvider } from './dataSources'
import { router } from './router'
import { StoreProvider } from './store'
import { getThemeConfig, GlobalStyle } from './theme'

export default function App() {
  return (
    <ConfigProvider locale={viVN}>
      <ThemeProvider defaultThemeMode="light" theme={getThemeConfig}>
        <GlobalStyle />
        <AntdApp>
          <AuthProvider>
            <SourcesProvider>
              <PagesProvider>
                <StoreProvider>
                  <RouterProvider router={router} />
                </StoreProvider>
              </PagesProvider>
            </SourcesProvider>
          </AuthProvider>
        </AntdApp>
      </ThemeProvider>
    </ConfigProvider>
  )
}
