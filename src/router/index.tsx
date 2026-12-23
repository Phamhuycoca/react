import { Spin } from 'antd'
import { createBrowserRouter } from 'react-router'
import { StoreLayout } from '../layouts/StoreLayout'
import { LoginPage } from '../pages/Login'
import { NotFoundPage } from '../pages/NotFound'
import { StoreHomePage } from '../pages/StoreHome'
import { AppFrame } from './AppFrame'
import { GuestOnly, RequirePermission } from './guards'

const loadPageEditor = async () => ({
  Component: (await import('../pages/PageEditor')).PageEditorPage,
})

/** Thêm trang mới: khai báo route ở đây và thêm mục vào layouts/menu.tsx. */
export const router = createBrowserRouter([
  {
    hydrateFallbackElement: <Spin fullscreen />,
    children: [
      {
        element: <GuestOnly />,
        children: [{ path: 'login', element: <LoginPage /> }],
      },
      {
        element: <StoreLayout />,
        children: [{ path: 'store', element: <StoreHomePage /> }],
      },
      {
        element: <AppFrame />,
        children: [
          {
            index: true,
            lazy: async () => ({
              Component: (await import('../pages/Dashboard')).DashboardPage,
            }),
          },
          {
            element: <RequirePermission permission="members.view" />,
            children: [
              {
                path: 'members',
                lazy: async () => ({
                  Component: (await import('../pages/Members')).MembersPage,
                }),
              },
            ],
          },
          {
            element: <RequirePermission permission="components.view" />,
            children: [
              {
                path: 'components',
                lazy: async () => ({
                  Component: (await import('../pages/Components'))
                    .ComponentsPage,
                }),
              },
            ],
          },
          {
            path: 'p/:slug',
            lazy: async () => ({
              Component: (await import('../pages/CustomPage'))
                .CustomPageView,
            }),
          },
          {
            path: 'pages',
            element: <RequirePermission permission="pages.manage" />,
            children: [
              {
                index: true,
                lazy: async () => ({
                  Component: (await import('../pages/PageList'))
                    .PageListPage,
                }),
              },
              { path: 'new', lazy: loadPageEditor },
              { path: ':id/edit', lazy: loadPageEditor },
            ],
          },
          {
            element: <RequirePermission permission="pages.manage" />,
            children: [
              {
                path: 'data-sources',
                lazy: async () => ({
                  Component: (await import('../pages/DataSources'))
                    .DataSourcesPage,
                }),
              },
              {
                path: 'store-settings',
                lazy: async () => ({
                  Component: (await import('../pages/StoreSettings'))
                    .StoreSettingsPage,
                }),
              },
            ],
          },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])
