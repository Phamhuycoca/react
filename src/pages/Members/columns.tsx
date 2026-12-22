import type { TableProps } from 'antd'
import type { Role } from '../../auth'
import { AppTag } from '../../components'
import { roleMeta, type Member } from './data'

export type MemberColumns = NonNullable<TableProps<Member>['columns']>

export const memberColumns: MemberColumns = [
  { title: 'Họ tên', dataIndex: 'name' },
  { title: 'Email', dataIndex: 'email' },
  {
    title: 'Vai trò',
    dataIndex: 'role',
    render: (role: Role) => (
      <AppTag color={roleMeta[role].color}>{roleMeta[role].label}</AppTag>
    ),
  },
]
