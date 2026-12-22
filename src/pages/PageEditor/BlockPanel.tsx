import { Form } from 'antd'
import {
  AppCard,
  AppForm,
  AppInput,
  AppSelect,
  AppTextArea,
} from '../../components'
import {
  blockDefinitions,
  getFieldError,
  type BlockField,
} from '../../customPages/blocks'
import type { Block, BlockWidth } from '../../customPages/types'

const widthOptions: { value: BlockWidth; label: string }[] = [
  { value: 'third', label: '1/3 hàng' },
  { value: 'half', label: '1/2 hàng' },
  { value: 'twoThirds', label: '2/3 hàng' },
  { value: 'full', label: 'Cả hàng' },
]

interface BlockPanelProps {
  block: Block
  onChange: (block: Block) => void
}

export function BlockPanel({ block, onChange }: BlockPanelProps) {
  const { label, fields } = blockDefinitions[block.type]
  return (
    <AppCard title={`Khối: ${label}`}>
      <AppForm>
        {fields.map((field) => {
          const value = block.props[field.name] ?? ''
          const error = getFieldError(field, value)
          return (
            <Form.Item
              key={field.name}
              label={field.label}
              htmlFor={`block-${field.name}`}
              required={field.required}
              validateStatus={error ? 'error' : undefined}
              help={error}
            >
              <FieldInput
                field={field}
                value={value}
                onChange={(next) =>
                  onChange({
                    ...block,
                    props: { ...block.props, [field.name]: next },
                  })
                }
              />
            </Form.Item>
          )
        })}
        <Form.Item label="Độ rộng" htmlFor="block-width">
          <AppSelect<BlockWidth>
            id="block-width"
            options={widthOptions}
            value={block.width}
            onChange={(width) => onChange({ ...block, width })}
          />
        </Form.Item>
      </AppForm>
    </AppCard>
  )
}

interface FieldInputProps {
  field: BlockField
  value: string
  onChange: (value: string) => void
}

function FieldInput({ field, value, onChange }: FieldInputProps) {
  const id = `block-${field.name}`
  if (field.kind === 'select') {
    return (
      <AppSelect<string>
        id={id}
        options={field.options}
        value={value}
        onChange={onChange}
      />
    )
  }
  if (field.kind === 'textarea') {
    return (
      <AppTextArea
        id={id}
        rows={5}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    )
  }
  return (
    <AppInput
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
