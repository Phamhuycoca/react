# React + Vite + Ant Design

```bash
npm install
npm run dev      # chạy thử
npm run build    # kiểm tra kiểu và đóng gói
npm run lint
npm test
```

- `src/theme/tokens.ts`: đổi màu chủ đạo, bo góc, font.
- `src/components/App*/style.ts`: style của từng component, viết bằng `createStyles` của `antd-style`.
- `src/router/index.tsx`: danh sách trang; `src/layouts/menu.tsx`: các mục menu. Thêm trang mới thì sửa cả hai.
- `src/auth/authService.ts`: đăng nhập giả (`admin` / `admin123`, `editor` / `editor123`, `viewer` / `viewer123`), chỉ chạy với `npm run dev`. Thay hàm `login` bằng API thật trước khi triển khai.
- `src/auth/permissions.ts`: vai trò nào có quyền gì. Chặn trang bằng `RequirePermission` trong router, ẩn mục menu bằng `permission` trong menu.tsx, ẩn nút bằng `useAuth().can('...')`.
- `src/customPages/`: trang tạo bằng kéo thả. Thêm loại khối trong `types.ts` và `blocks.tsx`; `pageStorage.ts` đang lưu vào trình duyệt, thay bằng API khi có máy chủ. Trình sửa nằm ở `src/pages/PageEditor/`. Trang có mục "Ai xem được" là "Mọi người" thì khách xem được không cần đăng nhập, trong khung `src/layouts/StoreLayout/`.
- `src/dataSources/`: khai báo và gọi API. Địa chỉ bắt đầu bằng `/mock/` được `mock.ts` trả lời ngay trong trình duyệt; khi có API thật thì đổi địa chỉ ở trang Nguồn dữ liệu.
- `src/formily/`: nối Formily với component của dự án, hiện dùng cho bảng cài đặt khối.
- `src/store/`: tên cửa hàng, trang chủ và menu cho khách; cửa hàng mở ở `/store`.

## Tạo thử một cửa hàng

1. Đăng nhập `admin`, vào **Quản lý trang**, tạo trang "Chi tiết" cho mọi người xem, thêm khối **Chi tiết sản phẩm** và chọn nguồn, tên, giá, ảnh.
2. Tạo trang "Sản phẩm" tương tự với khối **Lưới sản phẩm**; mục "Khi bấm vào sản phẩm" chọn "Trang trong cửa hàng", trang đích "Chi tiết", giá trị tham số lấy từ `id`.
3. Vào **Cài đặt cửa hàng** chọn trang chủ và menu, rồi mở `/store`.

Trang, nguồn dữ liệu và cài đặt đang lưu trong trình duyệt, nên máy khác chưa thấy được.

Chặn trang ở trình duyệt chỉ để tiện sử dụng; máy chủ phải tự kiểm tra token và quyền ở mọi API.
Khi triển khai, cấu hình máy chủ web trả về `index.html` cho mọi đường dẫn.
