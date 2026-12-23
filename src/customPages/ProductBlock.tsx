import { Typography } from 'antd'
import { AppCard } from '../components'
import { getPath, useRecords, useSources } from '../dataSources'
import type { BlockProps } from './fields'
import { formatPrice, toText } from './format'
import { useBlockParams } from './preview'
import { ProductImage } from './ProductImage'
import { useProductStyles } from './productStyle'
import { SourceStatus } from './SourceStatus'

export function ProductBlock({ props }: { props: BlockProps }) {
  const { styles } = useProductStyles()
  const { sources } = useSources()
  const source = sources.find(({ id }) => id === props.sourceId)
  const state = useRecords(source, useBlockParams(source))

  if (state.status !== 'ready') {
    return (
      <SourceStatus
        state={state}
        missingText="Không tìm thấy sản phẩm"
        notFoundAsMissing
      />
    )
  }
  const [record] = state.records
  const read = (field: string) => (field ? getPath(record, field) : undefined)
  const name = toText(read(props.titleField))
  const price = formatPrice(read(props.priceField))
  const description = toText(read(props.descriptionField))
  return (
    <AppCard>
      <div className={styles.detail}>
        {props.imageField && (
          <div className={styles.detailImage}>
            <ProductImage src={toText(read(props.imageField))} alt={name} />
          </div>
        )}
        <div>
          <Typography.Title level={2} style={{ marginTop: 0 }}>
            {name}
          </Typography.Title>
          {price && <p className={styles.price}>{price}</p>}
          {description && (
            <Typography.Paragraph style={{ whiteSpace: 'pre-wrap' }}>
              {description}
            </Typography.Paragraph>
          )}
        </div>
      </div>
    </AppCard>
  )
}
