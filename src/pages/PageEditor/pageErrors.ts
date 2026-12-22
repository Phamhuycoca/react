import { isValidSlug } from '../../customPages/slug'
import type { CustomPage } from '../../customPages/types'

export interface PageErrors {
  title: string | null
  slug: string | null
}

export function getPageErrors(
  page: CustomPage,
  allPages: CustomPage[],
): PageErrors {
  const duplicated = allPages.some(
    ({ id, slug }) => id !== page.id && slug === page.slug,
  )
  return {
    title: page.title.trim() ? null : 'Không được để trống.',
    slug: !isValidSlug(page.slug)
      ? 'Chỉ dùng chữ thường không dấu, số và dấu gạch nối.'
      : duplicated
        ? 'Đường dẫn này đã được dùng.'
        : null,
  }
}
