# React + Vite + Ant Design

```bash
npm install
npm run dev      # chạy thử
npm run build    # kiểm tra kiểu và đóng gói
npm run lint
```

- `src/theme/tokens.ts`: đổi màu chủ đạo, bo góc, font.
- `src/components/App*/style.ts`: style của từng component, viết bằng `createStyles` của `antd-style`.
- `src/router/index.tsx`: danh sách trang; `src/layouts/menu.tsx`: các mục menu. Thêm trang mới thì sửa cả hai.
- `src/auth/authService.ts`: đăng nhập giả (`admin` / `admin123`, `editor` / `editor123`, `viewer` / `viewer123`), chỉ chạy với `npm run dev`. Thay hàm `login` bằng API thật trước khi triển khai.
- `src/auth/permissions.ts`: vai trò nào có quyền gì. Chặn trang bằng `RequirePermission` trong router, ẩn mục menu bằng `permission` trong menu.tsx, ẩn nút bằng `useAuth().can('...')`.
- `src/customPages/`: trang tạo bằng kéo thả. Thêm loại khối trong `types.ts` và `blocks.tsx`; `pageStorage.ts` đang lưu vào trình duyệt, thay bằng API khi có máy chủ. Trình sửa nằm ở `src/pages/PageEditor/`.

Chặn trang ở trình duyệt chỉ để tiện sử dụng; máy chủ phải tự kiểm tra token và quyền ở mọi API.
Khi triển khai, cấu hình máy chủ web trả về `index.html` cho mọi đường dẫn.
