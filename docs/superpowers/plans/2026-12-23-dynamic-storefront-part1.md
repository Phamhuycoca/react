# Trang bán hàng động, phần 1: kế hoạch thực hiện

**Goal:** Quản trị viên khai báo API, ghép trang và nối trang; khách xem không cần đăng nhập.

**Architecture:** Mở rộng `src/customPages`; thêm `src/dataSources` (gọi API, dữ liệu giả), `src/store` (cài đặt cửa hàng), `src/formily` (nối Formily với component của dự án). Quy tắc kiểm tra là hàm thuần dùng chung cho Formily và lúc Lưu.

**Tech Stack:** React 19, antd 6, `@formily/core` + `@formily/react` 2.3.7, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-23-dynamic-storefront-part1-design.md`

## Global Constraints

- Không dùng `@formily/antd`, `@formily/antd-v5`. Không thêm thư viện gọi API.
- `Block.props` vẫn là `Record<string, string>`. Trang cũ đọc thành `visibility: 'roles'`; khối liên kết cũ đọc thành `target: 'url'`.
- Chỉ `GET`, `credentials: 'omit'`, tối đa 15 giây. Không chèn HTML từ API.
- Không commit khi người dùng chưa yêu cầu.

## Review Focus

- Tham số trên URL là `..` hoặc có `/`, `?`: không được đổi địa chỉ API sang đường dẫn khác.
- API trả dữ liệu sai cấu trúc (null, chữ, danh sách lẫn null): khối báo lỗi hoặc bỏ qua, không trắng trang.
- Phản hồi cũ về sau phản hồi mới khi khách đổi sản phẩm nhanh: chỉ hiện dữ liệu mới.
- Mở khối cũ trong trình sửa rồi không sửa gì: trang không bị coi là đã thay đổi.
- `localStorage` hỏng hoặc bị sửa tay: ứng dụng vẫn mở được.

## Tasks

- [x] **1. Nguồn dữ liệu.** `src/dataSources/{types,template,records,request,mock,sourceStorage}.ts`, provider, `useRecords`. Hàm: `getParamNames(url)`, `buildUrl(url, params): string | null`, `isValidSourceUrl(url)`, `getPath(value, path)`, `collectFields(record)`, `fetchRecords({ url, kind, dataPath }, signal): Promise<DataRecord[]>`. Test: `dataSources.test.ts`.
- [x] **2. Trang và khối.** `visibility`; khối `banner`, `products`, `product`; `resolveLink(props, pages, query?)`; `getFieldError(field, props, context)`, `getBlockError`, `getBlockWarnings`, `clearStaleFields`, `pagesUsingSource`, `pagesLinkingTo`, `pagesBrokenBySource`. Test: `customPages.test.ts`.
- [x] **3. Formily.** `src/formily/SettingsForm.tsx` nhận `fields`, `values`, `context`, `onChange`; thay ô nhập trong `BlockPanel`. Test bằng happy-dom: ẩn/hiện ô, lỗi tiếng Việt, đổi nguồn xóa trường cũ, mở ra không gọi `onChange`.
- [x] **4. Khung cửa hàng và định tuyến.** `src/store`, `StoreLayout`, `AppFrame` chọn khung theo trang, `/store`, `/store-settings`.
- [x] **5. Màn hình `/data-sources`**, cảnh báo khi sửa/xóa nguồn và xóa trang.
- [x] **6. Kiểm tra.** Test, build, lint, chạy thử trên trình duyệt cả luồng, README, review độc lập.
