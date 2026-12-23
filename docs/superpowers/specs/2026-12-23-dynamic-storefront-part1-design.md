# Thiết kế: trang bán hàng động, phần 1 (gắn API và nối trang)

**Trạng thái:** đã duyệt ngày 2026-12-23.

Ký hiệu: **[YC]** là điều người dùng yêu cầu hoặc đã chọn; **[ĐX]** là đề xuất của người thiết kế, có thể sửa.

## Mục đích

- **[YC]** Quản trị viên tự tạo các trang giao diện, ghép chúng lại với nhau và gắn địa chỉ API. Khách tương tác như trên một trang thương mại điện tử.
- **[YC]** Dùng Formily với Ant Design. Chưa có API nên dùng dữ liệu giả trước. Làm từng phần.
- **[ĐX]** Phần 1 xong khi: quản trị viên không viết code mà tạo được trang danh sách và trang chi tiết, và khách chưa đăng nhập bấm từ sản phẩm này sang đúng trang chi tiết của nó.

Các phần sau, có thiết kế riêng: (2) biểu mẫu Formily cho khách, gửi tới API; (3) giỏ hàng và đặt hàng.

## Các cách đã cân nhắc

- **A. Mở rộng trình kéo thả hiện có, Formily lo phần nhập liệu (đã chọn) [YC].** Giữ được trang cũ, kéo thả và phân quyền. Đổi lại phải tự nối Formily với component của dự án.
- **B. Cả trang là một schema Formily.** Một định dạng duy nhất, nhưng phải viết lại phần tạo trang và chuyển đổi trang cũ.
- **C. Designable.** Có sẵn trình thiết kế form, nhưng các bản antd 6 tìm thấy đều do bên thứ ba phát hành và thay luôn trình kéo thả đang có.

## Phạm vi

### 1. Trang công khai và khung trang cho khách [ĐX]

- `CustomPage` có thêm `visibility: 'public' | 'roles'`. Trang đã lưu không có trường này được đọc là `'roles'`, để không trang cũ nào tự thành công khai. Trang mới cũng mặc định `'roles'`.
- Bảng "Thông tin trang": "Ai xem được" có hai lựa chọn "Mọi người, không cần đăng nhập" và "Theo vai trò". Ô chọn vai trò chỉ hiện ở lựa chọn thứ hai.
- Đường dẫn vẫn là `/p/:slug` cho cả hai loại:

| Trang | Chưa đăng nhập | Đã đăng nhập |
|---|---|---|
| Công khai | Xem trong khung cửa hàng | Xem trong khung cửa hàng |
| Theo vai trò | Chuyển tới `/login`, đăng nhập xong quay lại | Như hiện nay: khung quản trị, thiếu quyền thì hiện 403 |
| Không tồn tại | 404 trong khung cửa hàng | 404 trong khung quản trị |

- Khung cửa hàng: tên cửa hàng (bấm về trang chủ), menu các trang, nút sáng/tối, chân trang đơn giản; menu thu gọn trên điện thoại. Người có quyền `pages.manage` thấy thêm nút "Sửa trang".
- `/store` chuyển tới trang chủ cửa hàng; chưa chọn trang chủ thì hiện thông báo trong khung cửa hàng. `/` vẫn là Tổng quan quản trị.
- Menu quản trị vẫn liệt kê các trang người dùng xem được, gồm cả trang công khai.

### 2. Cài đặt cửa hàng [ĐX]

Trang `/store-settings` (quyền `pages.manage`): tên cửa hàng, trang chủ, các trang trên menu theo thứ tự chọn. Chỉ chọn được trang công khai. Trang bị xóa hoặc không còn công khai thì tự biến mất khỏi menu cửa hàng.

### 3. Nguồn dữ liệu (API)

Trang `/data-sources` (quyền `pages.manage`): danh sách, thêm, sửa, xóa.

```ts
interface DataSource {
  id: string
  name: string                          // "Danh sách sản phẩm"
  kind: 'list' | 'item'
  url: string                           // "/mock/products/{id}"
  dataPath: string                      // "data.items"; rỗng là toàn bộ phản hồi
  sampleParams: Record<string, string>  // { id: "1" }
  fields: string[]                      // tìm được khi "Thử gọi", vd "name", "category.name"
}
```

- Chỉ gọi `GET`. Địa chỉ phải qua `isSafeUrl`.
- `{ten}` trong địa chỉ được thay bằng tham số cùng tên trên URL của trang, có mã hóa. Ví dụ `/p/chi-tiet?id=3` gọi `/mock/products/3`. Thiếu tham số thì không gọi.
- Nút **"Thử gọi"** dùng `sampleParams`, hiện dữ liệu mẫu và lấy danh sách trường (với danh sách thì đọc phần tử đầu; trường lồng nhau viết bằng dấu chấm; bỏ qua mảng). Phải thử thành công với đúng địa chỉ, loại và `dataPath` hiện tại mới lưu được. Danh sách rỗng được coi là chưa thành công vì không đọc được trường.
- Màn hình có ghi chú: địa chỉ này khách nhìn thấy được, không nhập khóa bí mật.
- Xóa nguồn đang được dùng: hộp xác nhận nêu tên các trang đang dùng.
- **[ĐX]** Sửa nguồn đang được dùng: nếu thay đổi làm mất trường đã ghép, đổi loại hoặc đổi tên tham số thì hộp xác nhận nêu tên các trang bị ảnh hưởng. Vẫn cho lưu, không tự sửa trang; trình sửa báo lỗi ở các khối đã ghép sai, gồm cả khối trỏ tới nguồn sai loại.
- **[ĐX]** Trình sửa cảnh báo (vẫn cho lưu) khi lưới sản phẩm gửi tên tham số mà trang đích không dùng.

**Lớp gọi dữ liệu:** một hàm duy nhất nhận nguồn và tham số. Địa chỉ bắt đầu bằng `/mock/` được trả lời ngay trong trình duyệt (có độ trễ nhỏ), kể cả ở bản build; địa chỉ khác dùng `fetch` với `credentials: 'omit'`, quá 15 giây thì báo lỗi, rời trang thì hủy. Không thêm thư viện.

**Dữ liệu giả:** khoảng 12 sản phẩm (`id`, `name`, `price`, `image`, `description`, `category.name`), ảnh nằm trong `public/`. `GET /mock/products` trả `{ data: { items: [...] } }`; `GET /mock/products/{id}` trả `{ data: {...} }`, sai mã thì lỗi 404. Hai nguồn tương ứng được tạo sẵn ở lần chạy đầu; quản trị viên xóa thì không tự tạo lại.

### 4. Khối mới và nối trang

Dữ liệu khối vẫn là `Record<string, string>` để không đổi định dạng lưu.

- **Banner [ĐX]:** ảnh nền (tùy chọn), tiêu đề, mô tả, nút (tùy chọn) nối tới nơi khác.
- **Lưới sản phẩm:** nguồn loại `list`; trường cho tên (bắt buộc), giá, ảnh; số lượng tối đa 4/8/12/24; khi bấm: không làm gì, hoặc sang trang được chọn kèm một tham số (tên tham số, lấy từ trường nào).
- **Chi tiết sản phẩm:** nguồn loại `item`; trường cho tên (bắt buộc), giá, ảnh, mô tả. Chưa có nút "Thêm vào giỏ" (phần 3).
- **Nút liên kết (sửa):** chọn "Trang trong cửa hàng" hoặc "Địa chỉ". Khối cũ không có lựa chọn này được đọc là "Địa chỉ".

Quy tắc nối trang:
- Lưu **mã trang**, không lưu đường dẫn, nên đổi đường dẫn không làm hỏng liên kết.
- Liên kết là thẻ `<a>` thật, mở được ở tab mới và dùng được bằng bàn phím.
- Trang đích không còn: khách thấy nội dung nhưng không bấm được; trình sửa báo lỗi ở khối đó. Xóa trang đang được trỏ tới: hộp xác nhận nêu tên các trang bị ảnh hưởng.
- Trang công khai trỏ tới trang theo vai trò: trình sửa cảnh báo nhưng vẫn cho lưu.

Hiển thị:
- Đang tải: khung chờ. Lỗi: thông báo và nút "Thử lại". Rỗng: "Chưa có sản phẩm". Thiếu tham số: "Không tìm thấy sản phẩm". Khối lỗi không làm hỏng khối khác.
- Giá là số thì định dạng VND; là chữ thì hiện nguyên văn. Trường thiếu thì bỏ trống. Ảnh thiếu, lỗi hoặc có địa chỉ không an toàn thì hiện ảnh thay thế. Không bao giờ chèn HTML từ API.
- Trong trình sửa, khối dùng `sampleParams` để xem trước.

### 5. Formily trong bảng cài đặt khối [YC: dùng Formily]

- Thêm `@formily/core`, `@formily/react` (2.3.7) và `react-is`. **Không** dùng `@formily/antd` hay `@formily/antd-v5` vì không khai báo hỗ trợ antd 6.
- Đã thử `createSchemaField`, `connect`, `x-reactions` và kiểm tra bắt buộc với React 19, StrictMode và antd 6: chạy đúng, không có cảnh báo.
- `src/formily/`: lớp nối `Form.Item`, `AppInput`, `AppTextArea`, `AppSelect` với Formily. Phần 2 dùng lại lớp này.
- Khai báo `fields` trong `blocks.tsx` vẫn là nguồn duy nhất, thêm điều kiện hiện và danh sách chọn động (nguồn, trường của nguồn đã chọn, trang). Một hàm chuyển nó thành schema Formily.
- Trình sửa phải kiểm tra được cả khối không được chọn, nên quy tắc kiểm tra là hàm thuần, dùng chung cho Formily và lúc Lưu. Thông báo lỗi bằng tiếng Việt. Ô đang ẩn không bị kiểm tra.
- Đổi nguồn dữ liệu thì xóa các trường đã ghép không có trong nguồn mới.
- Mọi khối, kể cả khối cũ, dùng bảng mới này.

### 6. Lưu trữ

Như trang hiện nay: `localStorage`, đọc có kiểm tra kiểu, đồng bộ giữa các tab, mọi thao tác lưu nằm trong file riêng để thay bằng API. Hệ quả: **khách ở máy khác chưa thấy trang** cho tới khi có máy chủ. Lớp chặn quyền ở trình duyệt chỉ để tiện sử dụng.

**[ĐX]** Phần 1 dùng và nghiệm thu bằng `npm run dev`. Bản build chưa đăng nhập được (đăng nhập giả chỉ chạy khi phát triển) nên chưa có cách tạo trang ở đó; phần 1 không thay đổi điều này và không tạo sẵn cửa hàng mẫu. Dữ liệu giả chạy trong bản build chỉ để không phụ thuộc máy chủ phát triển.

## Ngoài phạm vi phần 1

Giỏ hàng, đặt hàng, form của khách; tìm kiếm, lọc, phân trang; API cần khóa hoặc đăng nhập; phương thức khác `GET`; tài khoản khách; SEO; nhập schema JSON tùy ý.

## Điều phải tránh

- Trang cũ mất dữ liệu, đổi cách hiển thị hoặc tự thành công khai.
- Một API hỏng làm trắng cả trang.
- Phải sửa khối khi thay dữ liệu giả bằng API thật có cùng cấu trúc.

## Kiểm tra

- Dự án chưa có công cụ test: thêm Vitest **[ĐX]** cho các hàm thuần (đọc dữ liệu đã lưu, thay tham số, lấy trường, kiểm tra khối, tạo liên kết) và lớp nối Formily.
- `npm run build`, `npm run lint`.
- Chạy thử trên trình duyệt: tạo trang chi tiết và danh sách, nối hai trang, đăng xuất, xem như khách ở màn hình rộng và điện thoại; mở một trang lưu theo định dạng cũ.
- Cập nhật `README.md`.

## Để người thực hiện quyết định

Tên file và component, chi tiết style (theo token sẵn có), nội dung sản phẩm mẫu, bố cục cụ thể của từng khối, câu chữ thông báo.
