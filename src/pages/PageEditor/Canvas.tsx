import type { ReactNode } from 'react'
import { useDroppable } from '@dnd-kit/core'
import { useGridStyles } from '../../customPages/gridStyle'
import { CANVAS_ID } from './dnd'
import { useStyles } from './style'

interface CanvasProps {
  /** Tắt vùng cuối trang khi kéo bằng bàn phím. */
  disabled: boolean
  children: ReactNode
}

export function Canvas({ disabled, children }: CanvasProps) {
  const { styles, cx } = useStyles()
  const { styles: grid } = useGridStyles()
  const { setNodeRef, isOver } = useDroppable({ id: CANVAS_ID, disabled })
  return (
    <section
      ref={setNodeRef}
      aria-label="Nội dung trang"
      className={cx(styles.canvas, isOver && styles.canvasOver)}
    >
      <div className={grid.grid}>{children}</div>
    </section>
  )
}
