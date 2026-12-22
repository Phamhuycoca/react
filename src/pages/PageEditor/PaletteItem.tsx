import type { PointerEventHandler } from 'react'
import { useDraggable } from '@dnd-kit/core'
import { AppButton } from '../../components'
import { blockDefinitions } from '../../customPages/blocks'
import type { BlockType } from '../../customPages/types'
import type { DragData } from './dnd'
import { useStyles } from './style'

interface PaletteItemProps {
  type: BlockType
  onAdd: () => void
}

/** Kéo vào trang để chèn; bấm (hoặc Enter) để thêm vào cuối. */
export function PaletteItem({ type, onAdd }: PaletteItemProps) {
  const { styles } = useStyles()
  const { label, icon } = blockDefinitions[type]
  const { setNodeRef, listeners } = useDraggable({
    id: `palette:${type}`,
    data: { source: 'palette', type, label } satisfies DragData,
  })
  return (
    <AppButton
      ref={setNodeRef}
      className={styles.paletteItem}
      icon={icon}
      block
      onPointerDown={listeners?.onPointerDown as PointerEventHandler}
      onClick={onAdd}
    >
      {label}
    </AppButton>
  )
}
