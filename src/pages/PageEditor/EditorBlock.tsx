import { DeleteOutlined, HolderOutlined } from '@ant-design/icons'
import { useSortable } from '@dnd-kit/sortable'
import { AppButton } from '../../components'
import {
  blockDefinitions,
  getBlockError,
  renderBlock,
} from '../../customPages/blocks'
import { useGridStyles } from '../../customPages/gridStyle'
import type { Block } from '../../customPages/types'
import { useFieldContext } from '../../customPages/useFieldContext'
import type { DragData } from './dnd'
import { useStyles } from './style'

interface EditorBlockProps {
  block: Block
  selected: boolean
  onSelect: () => void
  onDelete: () => void
}

export function EditorBlock({
  block,
  selected,
  onSelect,
  onDelete,
}: EditorBlockProps) {
  const { styles, cx } = useStyles()
  const { styles: grid } = useGridStyles()
  const { label } = blockDefinitions[block.type]
  const context = useFieldContext()
  const {
    setNodeRef,
    setActivatorNodeRef,
    attributes,
    listeners,
    isDragging,
    isOver,
    activeIndex,
    index,
  } = useSortable({
    id: block.id,
    data: { source: 'block', label } satisfies DragData,
  })
  const movesDown = activeIndex !== -1 && activeIndex < index

  return (
    <div
      ref={setNodeRef}
      data-block={block.type}
      className={cx(
        grid[block.width],
        styles.block,
        getBlockError(block, context) !== null && styles.invalid,
        selected && styles.selected,
        isDragging && styles.dragging,
        isOver &&
          !isDragging &&
          (movesDown ? styles.dropAfter : styles.dropBefore),
      )}
      onClick={onSelect}
    >
      <div className={styles.blockBar}>
        <AppButton
          {...attributes}
          {...listeners}
          ref={setActivatorNodeRef}
          className={styles.handle}
          type="text"
          size="small"
          icon={<HolderOutlined />}
          aria-label={`Di chuyển ${label}`}
        />
        <AppButton
          className={styles.blockName}
          type="text"
          size="small"
          aria-pressed={selected}
        >
          {label}
        </AppButton>
        <AppButton
          type="text"
          size="small"
          danger
          icon={<DeleteOutlined />}
          aria-label={`Xóa khối ${label}`}
          onClick={(event) => {
            event.stopPropagation()
            onDelete()
          }}
        />
      </div>
      <div inert>{renderBlock(block)}</div>
    </div>
  )
}
