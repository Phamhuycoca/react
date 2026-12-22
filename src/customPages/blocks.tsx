import type { ReactNode } from 'react'
import {
  AlignLeftOutlined,
  FontSizeOutlined,
  InfoCircleOutlined,
  LinkOutlined,
  NumberOutlined,
  TeamOutlined,
} from '@ant-design/icons'
import { Alert, Statistic, Typography } from 'antd'
import { AppCard } from '../components'
import { LinkBlock } from './LinkBlock'
import { MembersBlock } from './MembersBlock'
import { createId, type Block, type BlockType, type BlockWidth } from './types'
import { isSafeUrl } from './url'

export interface BlockField {
  name: string
  label: string
  kind: 'text' | 'textarea' | 'select'
  options?: { value: string; label: string }[]
  required?: boolean
  /** Trả về lỗi, hoặc null nếu hợp lệ. */
  validate?: (value: string) => string | null
}

interface BlockDefinition {
  label: string
  icon: ReactNode
  defaultWidth: BlockWidth
  defaultProps: Record<string, string>
  fields: BlockField[]
  render: (props: Record<string, string>) => ReactNode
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
    defaultProps: { label: 'Xem thêm', url: '/' },
    fields: [
      { name: 'label', label: 'Chữ trên nút', kind: 'text', required: true },
      {
        name: 'url',
        label: 'Địa chỉ',
        kind: 'text',
        required: true,
        validate: (value) =>
          isSafeUrl(value)
            ? null
            : 'Dùng /duong-dan hoặc địa chỉ bắt đầu bằng https://',
      },
    ],
    render: ({ label, url }) => <LinkBlock label={label} url={url} />,
  },
  members: {
    label: 'Bảng thành viên',
    icon: <TeamOutlined />,
    defaultWidth: 'full',
    defaultProps: {},
    fields: [],
    render: () => <MembersBlock />,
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

export function renderBlock({ type, props }: Block): ReactNode {
  const { defaultProps, render } = blockDefinitions[type]
  return render({ ...defaultProps, ...props })
}

export function getFieldError(field: BlockField, value: string): string | null {
  if (!value.trim()) return field.required ? 'Không được để trống.' : null
  return field.validate?.(value) ?? null
}

export function hasBlockError({ type, props }: Block): boolean {
  return blockDefinitions[type].fields.some(
    (field) => getFieldError(field, props[field.name] ?? '') !== null,
  )
}
