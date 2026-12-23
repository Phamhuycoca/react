import type { SourceKind } from '../dataSources'
import type { BlockField, BlockProps, FieldOption } from './fields'
import { isSafeUrl } from './url'

export const URL_ERROR = 'Dùng /duong-dan hoặc địa chỉ bắt đầu bằng https://'

export const validateUrl = (value: string) =>
  isSafeUrl(value) ? null : URL_ERROR

export function sourceField(kind: SourceKind): BlockField {
  return {
    name: 'sourceId',
    label: 'Nguồn dữ liệu',
    kind: 'select',
    required: true,
    options: (_, { sources }) =>
      sources
        .filter((source) => source.kind === kind)
        .map(({ id, name }) => ({ value: id, label: name })),
  }
}

/** Ô chọn một trường của nguồn dữ liệu đã chọn. */
export function mappingField(
  name: string,
  label: string,
  { required, visible }: Pick<BlockField, 'required' | 'visible'> = {},
): BlockField {
  return {
    name,
    label,
    kind: 'select',
    required,
    dependsOn: 'sourceId',
    visible: (props) => Boolean(props.sourceId) && (visible?.(props) ?? true),
    options: ({ sourceId }, { sources }) => [
      ...(required ? [] : [{ value: '', label: 'Không dùng' }]),
      ...(sources.find(({ id }) => id === sourceId)?.fields ?? []).map(
        (field) => ({ value: field, label: field }),
      ),
    ],
  }
}

const targetLabels = {
  none: 'Không chuyển trang',
  page: 'Trang trong cửa hàng',
  url: 'Địa chỉ',
}
export type LinkTarget = keyof typeof targetLabels

/** Các ô `target`, `pageId`, `url`; đọc kết quả bằng `resolveLink`. */
export function linkFields(
  label: string,
  targets: LinkTarget[],
  visible: (props: BlockProps) => boolean = () => true,
): BlockField[] {
  const fields: BlockField[] = [
    {
      name: 'target',
      label,
      kind: 'select',
      visible,
      options: targets.map(
        (value): FieldOption => ({ value, label: targetLabels[value] }),
      ),
    },
    {
      name: 'pageId',
      label: 'Trang đích',
      kind: 'select',
      required: true,
      visible: (props) => visible(props) && props.target === 'page',
      options: (_, { pages }) =>
        pages.map(({ id, title, visibility }) => ({
          value: id,
          label: visibility === 'public' ? title : `${title} (theo vai trò)`,
        })),
    },
  ]
  if (targets.includes('url')) {
    fields.push({
      name: 'url',
      label: 'Địa chỉ',
      kind: 'text',
      required: true,
      visible: (props) => visible(props) && props.target === 'url',
      validate: validateUrl,
    })
  }
  return fields
}
