import { Empty } from 'antd'
import { getPath, useRecords, useSources, type DataRecord } from '../dataSources'
import type { BlockProps } from './fields'
import { formatPrice, toText } from './format'
import { resolveLink } from './links'
import { usePages } from './pagesContext'
import { useBlockParams } from './preview'
import { ProductImage } from './ProductImage'
import { useProductStyles } from './productStyle'
import { SmartLink } from './SmartLink'
import { SourceStatus } from './SourceStatus'

export function ProductsBlock({ props }: { props: BlockProps }) {
  const { styles } = useProductStyles()
  const { sources } = useSources()
  const source = sources.find(({ id }) => id === props.sourceId)
  const state = useRecords(source, useBlockParams(source))

  if (state.status !== 'ready') {
    return (
      <SourceStatus
        state={state}
        missingText={source ? 'Không tìm thấy sản phẩm' : 'Chưa có sản phẩm'}
      />
    )
  }
  if (state.records.length === 0) return <Empty description="Chưa có sản phẩm" />
  return (
    <ul className={styles.grid}>
      {state.records.slice(0, Number(props.count) || 8).map((record, index) => (
        // API không bảo đảm có mã duy nhất, và danh sách không đổi thứ tự.
        <li key={index}>
          <ProductCard props={props} record={record} />
        </li>
      ))}
    </ul>
  )
}

interface ProductCardProps {
  props: BlockProps
  record: DataRecord
}

function ProductCard({ props, record }: ProductCardProps) {
  const { styles, cx } = useProductStyles()
  const { pages } = usePages()
  const read = (field: string) => (field ? getPath(record, field) : undefined)

  const name = toText(read(props.titleField))
  const price = formatPrice(read(props.priceField))
  const param = toText(read(props.paramField))
  const href = param
    ? resolveLink(props, pages, { [props.param]: param })
    : null

  const content = (
    <>
      {props.imageField && (
        <ProductImage src={toText(read(props.imageField))} alt="" />
      )}
      <div className={styles.cardBody}>
        <span>{name}</span>
        {price && <span className={styles.price}>{price}</span>}
      </div>
    </>
  )
  return href ? (
    <SmartLink href={href} className={cx(styles.card, styles.cardLink)}>
      {content}
    </SmartLink>
  ) : (
    <div className={styles.card}>{content}</div>
  )
}
