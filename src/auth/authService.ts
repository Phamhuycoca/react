import type { Role } from './permissions'

export interface User {
  username: string
  name: string
  role: Role
}

export interface Session {
  user: User
  token: string
}

export interface Credentials {
  username: string
  password: string
}

/** Lỗi có nội dung hiển thị được cho người dùng. */
export class AuthError extends Error {}

const devUsers: (User & { password: string })[] = import.meta.env.DEV
  ? [
      {
        username: 'admin',
        password: 'admin123',
        name: 'Quản trị viên',
        role: 'admin',
      },
      {
        username: 'editor',
        password: 'editor123',
        name: 'Biên tập viên',
        role: 'editor',
      },
      {
        username: 'viewer',
        password: 'viewer123',
        name: 'Người xem',
        role: 'viewer',
      },
    ]
  : []

/**
 * ĐĂNG NHẬP GIẢ, chỉ chạy với `npm run dev`.
 * Khi có máy chủ, thay phần thân hàm này bằng lời gọi API thật.
 */
export async function login(credentials: Credentials): Promise<Session> {
  if (!import.meta.env.DEV) {
    throw new AuthError('Chưa cấu hình máy chủ đăng nhập.')
  }

  await new Promise((resolve) => setTimeout(resolve, 400))
  const match = devUsers.find(
    ({ username, password }) =>
      username === credentials.username && password === credentials.password,
  )
  if (!match) {
    throw new AuthError('Tên đăng nhập hoặc mật khẩu không đúng.')
  }
  const { username, name, role } = match
  return { user: { username, name, role }, token: 'dev-token' }
}
