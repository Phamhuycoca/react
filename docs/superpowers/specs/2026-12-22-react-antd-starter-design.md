# Thiết kế: bộ khung React + Vite + Ant Design

**Trạng thái:** đã duyệt ngày 2026-12-22.

## Mục đích
Bộ khung để phát triển ứng dụng về sau (suy đoán, người dùng chưa nói rõ loại ứng dụng). Style của component antd viết bằng TypeScript, không dùng file CSS/LESS.

## Phạm vi
- Vite 8, React, antd 6, `antd-style` 4, TypeScript strict, oxlint (thay ESLint vì `typescript-eslint` chưa hỗ trợ TypeScript 7).
- `src/theme/`: token màu, bo góc, font; cấu hình sáng/tối.
- `src/components/App*/`: mỗi component gồm `index.tsx` và `style.ts` (`createStyles`): Button, Input, Select, Card, Table, Modal, Form, Tag. Giữ nguyên mọi props gốc của antd.
- `src/pages/Demo/`: một trang xem thử các component, có nút chuyển sáng/tối.
- Màu chủ đạo xanh dương, bo góc 8px, locale tiếng Việt. Đổi màu chỉ cần sửa một file.

## Ngoài phạm vi
Router, gọi API, quản lý state.

## Các cách đã cân nhắc
- **Theme token + `antd-style` (đã chọn):** có kiểu, dùng được token, hỗ trợ hover và responsive; thêm một thư viện.
- **Chỉ theme token:** không thêm thư viện, nhưng khó tùy biến sâu.
- **`styled-components`:** quen thuộc, nhưng không gắn sẵn với token antd.

## Để người thực hiện quyết định
Giá trị token cụ thể, chi tiết style, dữ liệu mẫu của trang demo.
