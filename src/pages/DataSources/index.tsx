import { useState } from 'react'
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons'
import { App, Flex, type TableProps } from 'antd'
import { AppButton, AppCard, AppTable, AppTag } from '../../components'
import { usePages } from '../../customPages'
import { createId } from '../../customPages/types'
import { pagesBrokenBySource, pagesUsingSource } from '../../customPages/usage'
import { useSources, type DataSource } from '../../dataSources'
import { PageTitles } from './PageTitles'
import { SourceModal } from './SourceModal'

const newSource = (): DataSource => ({
  id: createId(),
  name: '',
  kind: 'list',
  url: '',
  dataPath: '',
  sampleParams: {},
  fields: [],
})

export function DataSourcesPage() {
  const { sources, saveSource, deleteSource } = useSources()
  const { pages } = usePages()
  const { message, modal } = App.useApp()
  const [editing, setEditing] = useState<DataSource | null>(null)

  const save = async (source: DataSource) => {
    const broken = pagesBrokenBySource(pages, sources, source)
    if (broken.length > 0) {
      const confirmed = await modal.confirm({
        title: 'Thay đổi này làm hỏng trang đang dùng',
        content: (
          <PageTitles
            pages={broken}
            text="Sau khi lưu, hãy mở các trang sau để chọn lại:"
          />
        ),
        okText: 'Vẫn lưu',
        okButtonProps: { danger: true },
      })
      if (!confirmed) return
    }
    try {
      saveSource(source)
    } catch {
      message.error('Không lưu được. Bộ nhớ trình duyệt có thể đã đầy.')
      return
    }
    setEditing(null)
    message.success('Đã lưu nguồn dữ liệu.')
  }

  const remove = async (source: DataSource) => {
    const users = pagesUsingSource(pages, source.id)
    const confirmed = await modal.confirm({
      title: `Xóa nguồn ${source.name}?`,
      content: users.length > 0 && (
        <PageTitles pages={users} text="Các trang sau đang dùng nguồn này:" />
      ),
      okText: 'Xóa',
      okButtonProps: { danger: true },
    })
    if (!confirmed) return
    try {
      deleteSource(source.id)
    } catch {
      message.error('Không xóa được nguồn. Vui lòng thử lại.')
    }
  }

  const columns: TableProps<DataSource>['columns'] = [
    { title: 'Tên', dataIndex: 'name' },
    {
      title: 'Loại',
      dataIndex: 'kind',
      render: (kind: DataSource['kind']) => (
        <AppTag>{kind === 'list' ? 'Danh sách' : 'Một mục'}</AppTag>
      ),
    },
    { title: 'Địa chỉ', dataIndex: 'url' },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 120,
      render: (_, source) => (
        <Flex gap="small">
          <AppButton
            type="text"
            icon={<EditOutlined />}
            aria-label={`Sửa ${source.name}`}
            title="Sửa"
            onClick={() => setEditing(source)}
          />
          <AppButton
            type="text"
            danger
            icon={<DeleteOutlined />}
            aria-label={`Xóa ${source.name}`}
            title="Xóa"
            onClick={() => remove(source)}
          />
        </Flex>
      ),
    },
  ]

  return (
    <AppCard
      title="Nguồn dữ liệu"
      extra={
        <AppButton
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setEditing(newSource())}
        >
          Thêm nguồn
        </AppButton>
      }
    >
      <AppTable<DataSource>
        rowKey="id"
        columns={columns}
        dataSource={sources}
        pagination={false}
        scroll={{ x: 'max-content' }}
      />
      {editing && (
        <SourceModal
          key={editing.id}
          initial={editing}
          onSave={save}
          onCancel={() => setEditing(null)}
        />
      )}
    </AppCard>
  )
}
