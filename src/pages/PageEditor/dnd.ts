import {
  closestCenter,
  pointerWithin,
  type Announcements,
  type CollisionDetection,
  type KeyboardCoordinateGetter,
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import type { Block, BlockType } from '../../customPages/types'

export const CANVAS_ID = 'canvas'

/** Dữ liệu gắn vào phần tử đang kéo. */
export type DragData =
  | { source: 'palette'; type: BlockType; label: string }
  | { source: 'block'; label: string }

/**
 * Ưu tiên khối nằm dưới con trỏ. Ở khe giữa các khối thì chọn khối gần nhất;
 * phía dưới khối cuối cùng thì tính là cuối trang.
 */
export const detectCollision: CollisionDetection = (args) => {
  const blocks = args.droppableContainers.filter(({ id }) => id !== CANVAS_ID)
  const nearest = () => closestCenter({ ...args, droppableContainers: blocks })
  const pointer = args.pointerCoordinates
  if (!pointer) return nearest() // kéo bằng bàn phím

  const hits = pointerWithin(args)
  const blockHits = hits.filter(({ id }) => id !== CANVAS_ID)
  if (blockHits.length > 0) return blockHits
  if (hits.length === 0) return []

  const bottom = Math.max(
    ...blocks.map(({ id }) => args.droppableRects.get(id)?.bottom ?? 0),
  )
  return pointer.y > bottom ? hits : nearest()
}

const keyboardSteps: Record<string, number> = {
  ArrowDown: 1,
  ArrowRight: 1,
  ArrowUp: -1,
  ArrowLeft: -1,
}

/** Phím mũi tên chuyển khối đi đúng một vị trí theo thứ tự trên trang. */
export const stepByOrder: KeyboardCoordinateGetter = (
  event,
  { active, context: { over, collisionRect, droppableRects, active: dragged } },
) => {
  const step = keyboardSteps[event.code]
  if (!step || !collisionRect) return undefined
  event.preventDefault()

  const order = (dragged?.data.current?.sortable?.items ?? []) as string[]
  const index = order.indexOf(String(over?.id ?? active))
  const target = droppableRects.get(order[index + step])
  if (!target) return undefined
  return {
    x: target.left + (target.width - collisionRect.width) / 2,
    y: target.top + (target.height - collisionRect.height) / 2,
  }
}

/** Chèn khối mới vào trước khối đích, hoặc vào cuối trang. */
export function insertBlock(
  blocks: Block[],
  block: Block,
  overId: string,
): Block[] {
  const index = blocks.findIndex(({ id }) => id === overId)
  return index === -1
    ? [...blocks, block]
    : [...blocks.slice(0, index), block, ...blocks.slice(index)]
}

/** Chuyển khối tới vị trí của khối đích, hoặc xuống cuối trang. */
export function moveBlock(
  blocks: Block[],
  activeId: string,
  overId: string,
): Block[] {
  const from = blocks.findIndex(({ id }) => id === activeId)
  const over = blocks.findIndex(({ id }) => id === overId)
  const to = over === -1 ? blocks.length - 1 : over
  return from === -1 || from === to ? blocks : arrayMove(blocks, from, to)
}

type Labelled = { data: { current?: Record<string, unknown> } }
const labelOf = (item: Labelled | null) =>
  String(item?.data.current?.label ?? 'cuối trang')

/** Lời đọc cho trình đọc màn hình. */
export const announcements: Announcements = {
  onDragStart: ({ active }) => `Đang di chuyển ${labelOf(active)}.`,
  onDragOver: ({ over }) =>
    over ? `Vị trí hiện tại: ${labelOf(over)}.` : 'Đang ở ngoài trang.',
  onDragEnd: ({ active, over }) =>
    over ? `Đã đặt ${labelOf(active)}.` : `Đã hủy di chuyển.`,
  onDragCancel: () => 'Đã hủy di chuyển.',
}

export const screenReaderInstructions = {
  draggable:
    'Nhấn phím cách để nhấc khối, dùng phím mũi tên để di chuyển, nhấn phím cách lần nữa để đặt, nhấn Escape để hủy.',
}
