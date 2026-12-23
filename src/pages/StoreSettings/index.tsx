import { useState } from 'react'
import { App, Form } from 'antd'
import { Link } from 'react-router'
import {
  AppButton,
  AppCard,
  AppForm,
  AppInput,
  AppSelect,
} from '../../components'
import { usePages } from '../../customPages'
import { getStorePages, useStore, type StoreSettings } from '../../store'

export function StoreSettingsPage() {
  const { settings, saveSettings } = useStore()
  const { pages } = usePages()
  const { message } = App.useApp()
  const { home, menu } = getStorePages(settings, pages)
  const options = pages
    .filter(({ visibility }) => visibility === 'public')
    .map(({ id, title }) => ({ value: id, label: title }))

  // Chỉ lưu mục đã sửa, để không ghi đè mục vừa được sửa ở tab khác.
  const [changes, setChanges] = useState<Partial<StoreSettings>>({})
  const [version, setVersion] = useState(0)

  const save = () => {
    const next = { ...changes }
    if (next.name !== undefined) next.name = next.name.trim()
    // Nút xóa của ô chọn cho ra undefined.
    if ('homePageId' in next) next.homePageId ??= ''
    try {
      saveSettings(next)
      setChanges({})
      setVersion((value) => value + 1)
      message.success('Đã lưu cài đặt.')
    } catch {
      message.error('Không lưu được. Bộ nhớ trình duyệt có thể đã đầy.')
    }
  }

  return (
    <AppCard
      title="Cài đặt cửa hàng"
      extra={<Link to="/store">Xem cửa hàng</Link>}
      style={{ maxWidth: 640 }}
    >
      <AppForm<StoreSettings>
        key={version}
        initialValues={{
          name: settings.name,
          homePageId: home?.id,
          menuPageIds: menu.map(({ id }) => id),
        }}
        onValuesChange={(values: Partial<StoreSettings>) =>
          setChanges((current) => ({ ...current, ...values }))
        }
        onFinish={save}
      >
        <Form.Item
          name="name"
          label="Tên cửa hàng"
          rules={[{ required: true, whitespace: true }]}
        >
          <AppInput />
        </Form.Item>
        <Form.Item
          name="homePageId"
          label="Trang chủ"
          extra="Chỉ chọn được trang có mục Ai xem được là Mọi người."
        >
          <AppSelect allowClear options={options} placeholder="Chưa chọn" />
        </Form.Item>
        <Form.Item
          name="menuPageIds"
          label="Các trang trên menu"
          extra="Menu hiện theo thứ tự chọn."
        >
          <AppSelect mode="multiple" options={options} placeholder="Chưa chọn" />
        </Form.Item>
        <AppButton type="primary" htmlType="submit">
          Lưu
        </AppButton>
      </AppForm>
    </AppCard>
  )
}
