import { useAuth } from '../../auth'
import { AppCard } from '../../components'

export function DashboardPage() {
  const { user } = useAuth()
  return (
    <AppCard title={`Xin chào, ${user?.name}`}>
      Chọn một mục trong menu để bắt đầu.
    </AppCard>
  )
}
