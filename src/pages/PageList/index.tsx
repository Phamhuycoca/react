import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons'
import { App, Flex, Popconfirm, type TableProps } from 'antd'
import { Link, useNavigate } from 'react-router'
import type { Role } from '../../auth'
import { AppButton, AppCard, AppTable, AppTag } from '../../components'
import { pagePath, usePages, type CustomPage } from '../../customPages'
import { pagesLinkingTo } from '../../customPages/usage'
import { roleMeta } from '../Members/data'

function describeLinks(linking: CustomPage[]): string | undefined {
  if (linking.length === 0) return undefined
  const titles = linking.map(({ title }) => title).join(', ')
  return `Liên kết ở các trang sau sẽ ngừng hoạt động: ${titles}.`
}

export function PageListPage() {
  const { pages, deletePage } = usePages()
  const { message } = App.useApp()
  const navigate = useNavigate()

  const remove = (id: string) => {
    try {
      deletePage(id)
    } catch {
      message.error('Không xóa được trang. Vui lòng thử lại.')
    }
  }

  const columns: TableProps<CustomPage>['columns'] = [
    {
      title: 'Tên trang',
      dataIndex: 'title',
      render: (title: string, page) => <Link to={pagePath(page)}>{title}</Link>,
    },
    { title: 'Đường dẫn', key: 'path', render: (_, page) => pagePath(page) },
    {
      title: 'Ai xem được',
      dataIndex: 'roles',
      render: (roles: Role[], { visibility }) =>
        visibility === 'public' ? (
          <AppTag color="gold">Mọi người</AppTag>
        ) : (
          <Flex gap="small">
            {(['admin', ...roles] as Role[]).map((role) => (
              <AppTag key={role} color={roleMeta[role].color}>
                {roleMeta[role].label}
              </AppTag>
            ))}
          </Flex>
        ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 120,
      render: (_, page) => (
        <Flex gap="small">
          <AppButton
            type="text"
            icon={<EditOutlined />}
            aria-label={`Sửa ${page.title}`}
            title="Sửa"
            onClick={() => navigate(`/pages/${page.id}/edit`)}
          />
          <Popconfirm
            title={`Xóa trang ${page.title}?`}
            description={describeLinks(pagesLinkingTo(pages, page.id))}
            okText="Xóa"
            okButtonProps={{ danger: true }}
            onConfirm={() => remove(page.id)}
          >
            <AppButton
              type="text"
              danger
              icon={<DeleteOutlined />}
              aria-label={`Xóa ${page.title}`}
              title="Xóa"
            />
          </Popconfirm>
        </Flex>
      ),
    },
  ]

  return (
    <AppCard
      title="Danh sách trang"
      extra={
        <AppButton
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate('/pages/new')}
        >
          Tạo trang
        </AppButton>
      }
    >
      <AppTable<CustomPage>
        rowKey="id"
        columns={columns}
        dataSource={pages}
        pagination={false}
        scroll={{ x: 'max-content' }}
      />
    </AppCard>
  )
}
