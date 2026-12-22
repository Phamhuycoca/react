export type Role = 'admin' | 'editor' | 'viewer'

export type Permission =
  | 'members.view'
  | 'members.create'
  | 'members.update'
  | 'members.changeRole'
  | 'members.delete'
  | 'components.view'
  | 'pages.manage'

/** Vai trò nào được làm gì. Sửa phân quyền tại đây. */
const rolePermissions: Record<Role, readonly Permission[]> = {
  admin: [
    'members.view',
    'members.create',
    'members.update',
    'members.changeRole',
    'members.delete',
    'components.view',
    'pages.manage',
  ],
  editor: ['members.view', 'members.update', 'components.view'],
  viewer: ['components.view'],
}

export function isRole(value: unknown): value is Role {
  return typeof value === 'string' && Object.hasOwn(rolePermissions, value)
}

export function roleHasPermission(role: Role, permission: Permission): boolean {
  return rolePermissions[role].includes(permission)
}
