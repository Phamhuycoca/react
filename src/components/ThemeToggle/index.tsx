import { MoonOutlined, SunOutlined } from '@ant-design/icons'
import { useThemeMode } from 'antd-style'
import { AppButton } from '../AppButton'

export function ThemeToggle() {
  const { isDarkMode, setThemeMode } = useThemeMode()
  const label = isDarkMode ? 'Giao diện sáng' : 'Giao diện tối'
  return (
    <AppButton
      type="text"
      icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
      aria-label={label}
      title={label}
      onClick={() => setThemeMode(isDarkMode ? 'light' : 'dark')}
    />
  )
}
