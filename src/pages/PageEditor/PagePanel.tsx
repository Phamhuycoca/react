import { Form } from 'antd'
import { roleHasPermission, type Role } from '../../auth'
import { AppCard, AppForm, AppInput, AppSelect } from '../../components'
import type { CustomPage } from '../../customPages'
import type { Visibility } from '../../customPages/types'
import { toSlug } from '../../customPages/slug'
import { roleOptions } from '../Members/data'
import type { PageErrors } from './pageErrors'

const viewerOptions = roleOptions.filter(
  ({ value }) => !roleHasPermission(value, 'pages.manage'),
)

const visibilityOptions: { value: Visibility; label: string }[] = [
  { value: 'public', label: 'Mọi người, không cần đăng nhập' },
  { value: 'roles', label: 'Theo vai trò' },
]

interface PagePanelProps {
  page: CustomPage
  errors: PageErrors
  /** Chỉ hiện lỗi sau lần bấm Lưu đầu tiên. */
  showErrors: boolean
  onChange: (page: CustomPage) => void
}

export function PagePanel({
  page,
  errors,
  showErrors,
  onChange,
}: PagePanelProps) {
  const titleError = showErrors ? errors.title : null
  const slugError = showErrors || page.slug ? errors.slug : null

  // Đường dẫn đi theo tên trang cho tới khi người dùng tự sửa.
  const changeTitle = (title: string) =>
    onChange({
      ...page,
      title,
      slug: page.slug === toSlug(page.title) ? toSlug(title) : page.slug,
    })

  return (
    <AppCard title="Thông tin trang">
      <AppForm>
        <Form.Item
          label="Tên trang"
          htmlFor="page-title"
          required
          validateStatus={titleError ? 'error' : undefined}
          help={titleError}
        >
          <AppInput
            id="page-title"
            value={page.title}
            onChange={(event) => changeTitle(event.target.value)}
          />
        </Form.Item>
        <Form.Item
          label="Đường dẫn"
          htmlFor="page-slug"
          required
          validateStatus={slugError ? 'error' : undefined}
          help={slugError}
        >
          <AppInput
            id="page-slug"
            prefix="/p/"
            value={page.slug}
            onChange={(event) => onChange({ ...page, slug: event.target.value })}
          />
        </Form.Item>
        <Form.Item label="Ai xem được" htmlFor="page-visibility">
          <AppSelect<Visibility>
            id="page-visibility"
            options={visibilityOptions}
            value={page.visibility}
            onChange={(visibility) => onChange({ ...page, visibility })}
          />
        </Form.Item>
        {page.visibility === 'roles' && (
          <Form.Item
            label="Vai trò"
            htmlFor="page-roles"
            extra="Quản trị luôn xem được."
          >
            <AppSelect<Role[]>
              id="page-roles"
              mode="multiple"
              placeholder="Chỉ Quản trị"
              options={viewerOptions}
              value={page.roles}
              onChange={(roles) => onChange({ ...page, roles })}
            />
          </Form.Item>
        )}
      </AppForm>
    </AppCard>
  )
}
