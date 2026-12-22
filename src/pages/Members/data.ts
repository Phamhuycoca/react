import type { Role } from '../../auth'

export interface Member {
  id: number
  name: string
  email: string
  role: Role
}

export type MemberFormValues = Omit<Member, 'id'>

export const roleMeta: Record<Role, { label: string; color: string }> = {
  admin: { label: 'Quản trị', color: 'blue' },
  editor: { label: 'Biên tập', color: 'green' },
  viewer: { label: 'Người xem', color: 'default' },
}

export const roleOptions = (Object.keys(roleMeta) as Role[]).map((value) => ({
  value,
  label: roleMeta[value].label,
}))

export const initialMembers: Member[] = [
  { id: 1, name: 'Nguyễn An', email: 'an@example.com', role: 'admin' },
  { id: 2, name: 'Trần Bình', email: 'binh@example.com', role: 'editor' },
  { id: 3, name: 'Lê Chi', email: 'chi@example.com', role: 'viewer' },
]
