import { useAuth } from '../auth'
import { AppCard, AppTable } from '../components'
import { memberColumns } from '../pages/Members/columns'
import { initialMembers, type Member } from '../pages/Members/data'

/** Bảng chỉ đọc; không hiện gì với người không có quyền xem thành viên. */
export function MembersBlock() {
  const { can } = useAuth()
  if (!can('members.view')) return null
  return (
    <AppCard title="Thành viên">
      <AppTable<Member>
        rowKey="id"
        columns={memberColumns}
        dataSource={initialMembers}
        pagination={false}
        scroll={{ x: 'max-content' }}
      />
    </AppCard>
  )
}
