import { Alert, Form } from 'antd'
import { AppCard, AppForm, AppSelect } from '../../components'
import { blockDefinitions, withDefaults } from '../../customPages/blocks'
import type { Block, BlockWidth, CustomPage } from '../../customPages/types'
import { getBlockWarnings } from '../../customPages/usage'
import { useFieldContext } from '../../customPages/useFieldContext'
import { SettingsForm } from '../../formily/SettingsForm'

const widthOptions: { value: BlockWidth; label: string }[] = [
  { value: 'third', label: '1/3 hàng' },
  { value: 'half', label: '1/2 hàng' },
  { value: 'twoThirds', label: '2/3 hàng' },
  { value: 'full', label: 'Cả hàng' },
]

interface BlockPanelProps {
  block: Block
  /** Trang đang soạn. */
  page: CustomPage
  onChange: (block: Block) => void
}

export function BlockPanel({ block, page, onChange }: BlockPanelProps) {
  const { label, fields } = blockDefinitions[block.type]
  const context = useFieldContext()
  return (
    <AppCard title={`Khối: ${label}`}>
      <AppForm>
        <SettingsForm
          fields={fields}
          values={withDefaults(block)}
          context={context}
          onChange={(props) => onChange({ ...block, props })}
        />
        {getBlockWarnings(block, page, context).map((warning) => (
          <Alert
            key={warning}
            type="warning"
            showIcon
            title={warning}
            style={{ marginBottom: 16 }}
          />
        ))}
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
