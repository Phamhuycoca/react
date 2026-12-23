import type { ReactNode } from 'react'
import {
  AlignLeftOutlined,
  FontSizeOutlined,
  InfoCircleOutlined,
  LinkOutlined,
  PictureOutlined,
  ShopOutlined,
  TagOutlined,
  NumberOutlined,
  TeamOutlined,
} from '@ant-design/icons'
import { Alert, Statistic, Typography } from 'antd'
import { AppCard } from '../components'
import { BannerBlock } from './BannerBlock'
import { linkFields, mappingField, sourceField, validateUrl } from './fieldPresets'
import {
  getFieldError,
  type BlockField,
  type BlockProps,
  type FieldContext,
} from './fields'
import { LinkBlock } from './LinkBlock'
import { MembersBlock } from './MembersBlock'
import { ProductBlock } from './ProductBlock'
import { ProductsBlock } from './ProductsBlock'
import { createId, type Block, type BlockType, type BlockWidth } from './types'

interface BlockDefinition {
  label: string
  icon: ReactNode
  defaultWidth: BlockWidth
  /** Khối lưu trước khi có trường mới cũng dùng các giá trị này. */
  defaultProps: BlockProps
  fields: BlockField[]
  render: (props: BlockProps) => ReactNode
}

const alertTypes = ['info', 'success', 'warning', 'error'] as const

/**
 * Các loại khối. Thêm loại mới: thêm tên vào `blockTypes` trong types.ts,
 * rồi khai báo tại đây.
 */
export const blockDefinitions: Record<BlockType, BlockDefinition> = {
  heading: {
    label: 'Tiêu đề',
    icon: <FontSizeOutlined />,
    defaultWidth: 'full',
    defaultProps: { text: 'Tiêu đề mới' },
    fields: [{ name: 'text', label: 'Nội dung', kind: 'text', required: true }],
    render: ({ text }) => (
      <Typography.Title level={2} style={{ margin: 0 }}>
        {text}
      </Typography.Title>
    ),
  },
  paragraph: {
    label: 'Đoạn văn',
    icon: <AlignLeftOutlined />,
    defaultWidth: 'full',
    defaultProps: { text: 'Nội dung đoạn văn' },
    fields: [
      { name: 'text', label: 'Nội dung', kind: 'textarea', required: true },
    ],
    render: ({ text }) => (
      <Typography.Paragraph style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {text}
      </Typography.Paragraph>
    ),
  },
  stat: {
    label: 'Số liệu',
    icon: <NumberOutlined />,
    defaultWidth: 'third',
    defaultProps: { label: 'Tên số liệu', value: '0', suffix: '' },
    fields: [
      { name: 'label', label: 'Tên', kind: 'text', required: true },
      { name: 'value', label: 'Giá trị', kind: 'text', required: true },
      { name: 'suffix', label: 'Đơn vị', kind: 'text' },
    ],
    render: ({ label, value, suffix }) => (
      <AppCard>
        <Statistic title={label} value={value} suffix={suffix} />
      </AppCard>
    ),
  },
  alert: {
    label: 'Thông báo',
    icon: <InfoCircleOutlined />,
    defaultWidth: 'full',
    defaultProps: { text: 'Nội dung thông báo', type: 'info' },
    fields: [
      { name: 'text', label: 'Nội dung', kind: 'text', required: true },
      {
        name: 'type',
        label: 'Loại',
        kind: 'select',
        options: [
          { value: 'info', label: 'Thông tin' },
          { value: 'success', label: 'Thành công' },
          { value: 'warning', label: 'Cảnh báo' },
          { value: 'error', label: 'Lỗi' },
        ],
      },
    ],
    render: ({ text, type }) => (
      <Alert
        showIcon
        title={text}
        type={alertTypes.find((item) => item === type) ?? 'info'}
      />
    ),
  },
  link: {
    label: 'Nút liên kết',
    icon: <LinkOutlined />,
    defaultWidth: 'third',
    defaultProps: { label: 'Xem thêm', target: 'url', pageId: '', url: '/' },
    fields: [
      { name: 'label', label: 'Chữ trên nút', kind: 'text', required: true },
      ...linkFields('Mở tới', ['page', 'url']),
    ],
    render: (props) => <LinkBlock props={props} />,
  },
  members: {
    label: 'Bảng thành viên',
    icon: <TeamOutlined />,
    defaultWidth: 'full',
    defaultProps: {},
    fields: [],
    render: () => <MembersBlock />,
  },
  banner: {
    label: 'Banner',
    icon: <PictureOutlined />,
    defaultWidth: 'full',
    defaultProps: {
      title: 'Tiêu đề banner',
      text: '',
      image: '',
      label: '',
      target: 'page',
      pageId: '',
      url: '',
    },
    fields: [
      { name: 'title', label: 'Tiêu đề', kind: 'text', required: true },
      { name: 'text', label: 'Mô tả', kind: 'textarea' },
      {
        name: 'image',
        label: 'Địa chỉ ảnh nền',
        kind: 'text',
        validate: validateUrl,
      },
      {
        name: 'label',
        label: 'Chữ trên nút',
        kind: 'text',
        help: 'Bỏ trống nếu không cần nút.',
      },
      ...linkFields('Nút mở tới', ['page', 'url'], ({ label }) =>
        Boolean(label?.trim()),
      ),
    ],
    render: (props) => <BannerBlock props={props} />,
  },
  products: {
    label: 'Lưới sản phẩm',
    icon: <ShopOutlined />,
    defaultWidth: 'full',
    defaultProps: {
      sourceId: '',
      titleField: '',
      priceField: '',
      imageField: '',
      count: '8',
      target: 'none',
      pageId: '',
      param: 'id',
      paramField: '',
    },
    fields: [
      sourceField('list'),
      mappingField('titleField', 'Tên sản phẩm lấy từ', { required: true }),
      mappingField('priceField', 'Giá lấy từ'),
      mappingField('imageField', 'Ảnh lấy từ'),
      {
        name: 'count',
        label: 'Số sản phẩm tối đa',
        kind: 'select',
        options: ['4', '8', '12', '24'].map((value) => ({
          value,
          label: value,
        })),
      },
      ...linkFields('Khi bấm vào sản phẩm', ['none', 'page']),
      {
        name: 'param',
        label: 'Gửi kèm tham số',
        kind: 'text',
        required: true,
        help: 'Trùng tên trong dấu { } ở địa chỉ API của trang đích.',
        visible: ({ target }) => target === 'page',
        validate: (value) =>
          /^[\w-]+$/.test(value)
            ? null
            : 'Chỉ dùng chữ không dấu, số, gạch nối và gạch dưới.',
      },
      mappingField('paramField', 'Giá trị tham số lấy từ', {
        required: true,
        visible: ({ target }) => target === 'page',
      }),
    ],
    render: (props) => <ProductsBlock props={props} />,
  },
  product: {
    label: 'Chi tiết sản phẩm',
    icon: <TagOutlined />,
    defaultWidth: 'full',
    defaultProps: {
      sourceId: '',
      titleField: '',
      priceField: '',
      imageField: '',
      descriptionField: '',
    },
    fields: [
      sourceField('item'),
      mappingField('titleField', 'Tên sản phẩm lấy từ', { required: true }),
      mappingField('priceField', 'Giá lấy từ'),
      mappingField('imageField', 'Ảnh lấy từ'),
      mappingField('descriptionField', 'Mô tả lấy từ'),
    ],
    render: (props) => <ProductBlock props={props} />,
  },
}

export function createBlock(type: BlockType): Block {
  const { defaultWidth, defaultProps } = blockDefinitions[type]
  return {
    id: createId(),
    type,
    width: defaultWidth,
    props: { ...defaultProps },
  }
}

export function withDefaults({ type, props }: Block): BlockProps {
  return { ...blockDefinitions[type].defaultProps, ...props }
}

export function renderBlock(block: Block): ReactNode {
  return blockDefinitions[block.type].render(withDefaults(block))
}

/** Lỗi đầu tiên của khối, hoặc null. */
export function getBlockError(
  block: Block,
  context: FieldContext,
): string | null {
  const props = withDefaults(block)
  for (const field of blockDefinitions[block.type].fields) {
    const error = getFieldError(field, props, context)
    if (error !== null) return error
  }
  return null
}
