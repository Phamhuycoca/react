import type { CustomPage } from '../../customPages'

/** Danh sách trang bị ảnh hưởng, dùng trong hộp xác nhận. */
export function PageTitles({
  pages,
  text,
}: {
  pages: CustomPage[]
  text: string
}) {
  return (
    <>
      {text}
      <ul>
        {pages.map(({ id, title }) => (
          <li key={id}>{title}</li>
        ))}
      </ul>
    </>
  )
}
