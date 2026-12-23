import { getParamNames, type DataSource } from '../dataSources'
import { blockDefinitions, getBlockError, withDefaults } from './blocks'
import { isFieldVisible, type FieldContext } from './fields'
import type { Block, CustomPage } from './types'

/** Giá trị của trường nếu khối có trường đó và nó đang được dùng. */
function getActive(block: Block, name: string): string | undefined {
  const props = withDefaults(block)
  const field = blockDefinitions[block.type].fields.find(
    (item) => item.name === name,
  )
  return field && isFieldVisible(field, props) ? props[name] : undefined
}

const pagesWith = (pages: CustomPage[], test: (block: Block) => boolean) =>
  pages.filter(({ blocks }) => blocks.some(test))

export function pagesUsingSource(
  pages: CustomPage[],
  sourceId: string,
): CustomPage[] {
  return pagesWith(pages, (block) => getActive(block, 'sourceId') === sourceId)
}

/** Các trang khác có liên kết tới trang này. */
export function pagesLinkingTo(
  pages: CustomPage[],
  pageId: string,
): CustomPage[] {
  return pagesWith(
    pages.filter(({ id }) => id !== pageId),
    (block) => getActive(block, 'pageId') === pageId,
  )
}

function getPageParams(page: CustomPage, sources: DataSource[]): string[] {
  return page.blocks.flatMap((block) => {
    const id = getActive(block, 'sourceId')
    const source = sources.find((item) => item.id === id)
    return source ? getParamNames(source.url) : []
  })
}

/** Điểm đáng ngờ nhưng vẫn cho lưu. */
export function getBlockWarnings(
  block: Block,
  page: CustomPage,
  { sources, pages }: FieldContext,
): string[] {
  const pageId = getActive(block, 'pageId')
  // Trang đang soạn có thể khác bản đã lưu.
  const target = pageId === page.id ? page : pages.find(({ id }) => id === pageId)
  if (!target) return []

  const warnings: string[] = []
  if (page.visibility === 'public' && target.visibility !== 'public') {
    warnings.push(
      `Trang "${target.title}" chưa công khai, khách sẽ phải đăng nhập.`,
    )
  }
  const param = getActive(block, 'param')
  if (param && !getPageParams(target, sources).includes(param)) {
    warnings.push(`Trang "${target.title}" không dùng tham số "${param}".`)
  }
  return warnings
}

/** Các trang đang chạy đúng sẽ hỏng nếu lưu nguồn này. */
export function pagesBrokenBySource(
  pages: CustomPage[],
  sources: DataSource[],
  next: DataSource,
): CustomPage[] {
  const previous = sources.find(({ id }) => id === next.id)
  if (!previous) return []
  const before = { pages, sources }
  const after = {
    pages,
    sources: sources.map((source) => (source.id === next.id ? next : source)),
  }
  const names = (source: DataSource) =>
    getParamNames(source.url).sort().join()
  const users = new Set(pagesUsingSource(pages, next.id).map(({ id }) => id))
  const renamed = names(previous) !== names(next)

  return pages.filter(
    (page) =>
      (renamed && users.has(page.id)) ||
      page.blocks.some(
        (block) =>
          (getBlockError(block, before) === null &&
            getBlockError(block, after) !== null) ||
          (renamed &&
            Boolean(getActive(block, 'param')) &&
            users.has(getActive(block, 'pageId') ?? '')),
      ),
  )
}
