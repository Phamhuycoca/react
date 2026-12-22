import { useState } from 'react'
import { LockOutlined, UserOutlined } from '@ant-design/icons'
import { Alert, Checkbox, Form } from 'antd'
import { AuthError, useAuth, type Credentials } from '../../auth'
import {
  AppButton,
  AppCard,
  AppForm,
  AppInput,
  AppPassword,
  ThemeToggle,
} from '../../components'
import { useStyles } from './style'

type LoginFormValues = Credentials & { remember: boolean }

export function LoginPage() {
  const { styles } = useStyles()
  const { login } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  // Đăng nhập xong, GuestOnly tự chuyển về trang người dùng muốn vào.
  const submit = async ({ remember, ...credentials }: LoginFormValues) => {
    setError(null)
    setSubmitting(true)
    try {
      await login(credentials, remember)
    } catch (cause) {
      setError(
        cause instanceof AuthError
          ? cause.message
          : 'Không đăng nhập được. Vui lòng thử lại.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className={styles.page}>
      <AppCard className={styles.card} title="Đăng nhập" extra={<ThemeToggle />}>
        {error && (
          <Alert
            className={styles.alert}
            type="error"
            showIcon
            title={error}
          />
        )}
        <AppForm<LoginFormValues>
          initialValues={{ remember: false }}
          onFinish={submit}
          requiredMark={false}
        >
          <Form.Item
            name="username"
            label="Tên đăng nhập"
            rules={[{ required: true }]}
          >
            <AppInput prefix={<UserOutlined />} autoComplete="username" />
          </Form.Item>
          <Form.Item
            name="password"
            label="Mật khẩu"
            rules={[{ required: true }]}
          >
            <AppPassword
              prefix={<LockOutlined />}
              autoComplete="current-password"
            />
          </Form.Item>
          <Form.Item name="remember" valuePropName="checked">
            <Checkbox>Ghi nhớ đăng nhập</Checkbox>
          </Form.Item>
          <AppButton type="primary" htmlType="submit" block loading={submitting}>
            Đăng nhập
          </AppButton>
        </AppForm>
      </AppCard>
    </main>
  )
}
