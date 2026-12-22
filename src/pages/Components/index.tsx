import { Flex } from 'antd'
import {
  AppButton,
  AppCard,
  AppInput,
  AppPassword,
  AppSelect,
  AppTag,
  AppTextArea,
} from '../../components'
import { useStyles } from './style'

const options = [
  { value: 'a', label: 'Lựa chọn A' },
  { value: 'b', label: 'Lựa chọn B' },
]

export function ComponentsPage() {
  const { styles } = useStyles()
  return (
    <div className={styles.grid}>
      <AppCard title="Nút và nhãn">
        <Flex vertical gap="middle">
          <Flex wrap gap="small">
            <AppButton type="primary">Chính</AppButton>
            <AppButton>Phụ</AppButton>
            <AppButton type="dashed">Nét đứt</AppButton>
            <AppButton danger>Xóa</AppButton>
            <AppButton disabled>Đã khóa</AppButton>
          </Flex>
          <Flex wrap gap="small">
            <AppTag color="success">Hoạt động</AppTag>
            <AppTag color="warning">Chờ duyệt</AppTag>
            <AppTag color="error">Đã khóa</AppTag>
          </Flex>
        </Flex>
      </AppCard>

      <AppCard title="Ô nhập và danh sách chọn">
        <Flex vertical gap="small">
          <AppInput placeholder="Nhập văn bản" aria-label="Văn bản" allowClear />
          <AppPassword placeholder="Mật khẩu" aria-label="Mật khẩu" />
          <AppSelect
            placeholder="Chọn một mục"
            aria-label="Lựa chọn"
            options={options}
          />
          <AppTextArea placeholder="Ghi chú" aria-label="Ghi chú" rows={2} />
        </Flex>
      </AppCard>
    </div>
  )
}
