import { EditOutlined } from '@ant-design/icons'
import { Empty, Flex } from 'antd'
import { useNavigate, useParams } from 'react-router'
import { useAuth } from '../../auth'
import { AppButton } from '../../components'
import { useCanViewPage, usePages } from '../../customPages'
import { renderBlock } from '../../customPages/blocks'
import { useGridStyles } from '../../customPages/gridStyle'
import { ForbiddenPage } from '../Forbidden'
import { NotFoundPage } from '../NotFound'

export function CustomPageView() {
  const { slug } = useParams()
  const { pages } = usePages()
  const { user, can } = useAuth()
  const canView = useCanViewPage()
  const navigate = useNavigate()
  const { styles } = useGridStyles()

  const page = pages.find((item) => item.slug === slug)
  if (!page) {
    return user ? (
      <NotFoundPage />
    ) : (
      <NotFoundPage home={{ path: '/store', label: 'Về trang chủ' }} />
    )
  }
  if (!canView(page)) return <ForbiddenPage />

  return (
    <Flex vertical gap="middle">
      {can('pages.manage') && (
        <Flex justify="end">
          <AppButton
            icon={<EditOutlined />}
            onClick={() => navigate(`/pages/${page.id}/edit`)}
          >
            Sửa trang
          </AppButton>
        </Flex>
      )}
      {page.blocks.length === 0 ? (
        <Empty description="Trang chưa có nội dung" />
      ) : (
        <div className={styles.grid}>
          {page.blocks
            .filter(({ type }) => type !== 'members' || can('members.view'))
            .map((block) => (
              <div key={block.id} className={styles[block.width]}>
                {renderBlock(block)}
              </div>
            ))}
        </div>
      )}
    </Flex>
  )
}
