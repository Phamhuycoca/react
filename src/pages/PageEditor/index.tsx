import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import { SortableContext } from '@dnd-kit/sortable'
import { App } from 'antd'
import { useNavigate, useParams } from 'react-router'
import { AppButton, AppCard, AppModal } from '../../components'
import { pagePath, usePages, type CustomPage } from '../../customPages'
import { createBlock, getBlockError } from '../../customPages/blocks'
import { PreviewContext } from '../../customPages/preview'
import {
  blockTypes,
  createId,
  type Block,
  type BlockType,
} from '../../customPages/types'
import { useFieldContext } from '../../customPages/useFieldContext'
import { NotFoundPage } from '../NotFound'
import { BlockPanel } from './BlockPanel'
import { Canvas } from './Canvas'
import {
  announcements,
  detectCollision,
  insertBlock,
  moveBlock,
  screenReaderInstructions,
  stepByOrder,
  type DragData,
} from './dnd'
import { EditorBlock } from './EditorBlock'
import { getPageErrors } from './pageErrors'
import { PagePanel } from './PagePanel'
import { PaletteItem } from './PaletteItem'
import { useStyles } from './style'
import { useUnsavedGuard } from './useUnsavedGuard'

/** Dùng cho cả /pages/new và /pages/:id/edit. */
export function PageEditorPage() {
  const { id } = useParams()
  return <PageLoader key={id ?? 'new'} id={id} />
}

function PageLoader({ id }: { id?: string }) {
  const { pages } = usePages()
  // Chỉ đọc một lần, để tab khác sửa trang không làm mất bản đang soạn.
  const [initial] = useState<CustomPage | undefined>(() =>
    id === undefined
      ? { id: createId(), title: '', slug: '', visibility: 'roles', roles: [], blocks: [] }
      : pages.find((page) => page.id === id),
  )
  return initial ? <Editor initial={initial} /> : <NotFoundPage />
}

/** Giữ khối đứng yên khi kéo; vị trí thả được báo bằng vạch màu. */
const keepInPlace = () => null

function Editor({ initial }: { initial: CustomPage }) {
  const { styles } = useStyles()
  const { pages, savePage } = usePages()
  const context = useFieldContext()
  const { message } = App.useApp()
  const navigate = useNavigate()

  const [page, setPage] = useState(initial)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showErrors, setShowErrors] = useState(false)
  const [drag, setDrag] = useState<{
    label: string
    byKeyboard: boolean
  } | null>(null)

  const dirty = JSON.stringify(page) !== JSON.stringify(initial)
  const { blocker, allowLeave } = useUnsavedGuard(dirty)
  const errors = getPageErrors(page, pages)
  const selected = page.blocks.find(({ id }) => id === selectedId)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: stepByOrder }),
  )

  const setBlocks = (update: (blocks: Block[]) => Block[]) =>
    setPage((current) => ({ ...current, blocks: update(current.blocks) }))

  const addBlock = (type: BlockType, overId = '') => {
    const block = createBlock(type)
    setBlocks((blocks) => insertBlock(blocks, block, overId))
    setSelectedId(block.id)
  }

  const onDragStart = ({ active, activatorEvent }: DragStartEvent) => {
    const { label } = active.data.current as DragData
    setDrag({ label, byKeyboard: activatorEvent instanceof KeyboardEvent })
  }

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    setDrag(null)
    if (!over) return
    const data = active.data.current as DragData
    const overId = String(over.id)
    if (data.source === 'palette') addBlock(data.type, overId)
    else setBlocks((blocks) => moveBlock(blocks, String(active.id), overId))
  }

  const save = () => {
    setShowErrors(true)
    if (errors.title || errors.slug) {
      setSelectedId(null)
      message.error('Hãy kiểm tra lại thông tin trang.')
      return
    }
    const invalid = page.blocks.find(
      (block) => getBlockError(block, context) !== null,
    )
    if (invalid) {
      setSelectedId(invalid.id)
      message.error('Có khối chưa nhập đúng.')
      return
    }
    const saved = { ...page, title: page.title.trim() }
    try {
      savePage(saved)
    } catch {
      message.error('Không lưu được. Bộ nhớ trình duyệt có thể đã đầy.')
      return
    }
    allowLeave()
    message.success('Đã lưu trang.')
    navigate(pagePath(saved))
  }

  return (
    <>
      <div className={styles.toolbar}>
        {selected && (
          <AppButton onClick={() => setSelectedId(null)}>
            Thông tin trang
          </AppButton>
        )}
        <AppButton onClick={() => navigate('/pages')}>Hủy</AppButton>
        <AppButton type="primary" onClick={save}>
          Lưu
        </AppButton>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={detectCollision}
        accessibility={{ announcements, screenReaderInstructions }}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onDragCancel={() => setDrag(null)}
      >
        <div className={styles.editor}>
          <AppCard title="Khối có sẵn" size="small">
            <div className={styles.palette}>
              {blockTypes.map((type) => (
                <PaletteItem
                  key={type}
                  type={type}
                  onAdd={() => addBlock(type)}
                />
              ))}
            </div>
          </AppCard>

          <Canvas disabled={drag?.byKeyboard ?? false}>
            <SortableContext items={page.blocks} strategy={keepInPlace}>
              <PreviewContext value={true}>
                {page.blocks.map((block) => (
                  <EditorBlock
                    key={block.id}
                    block={block}
                    selected={block.id === selectedId}
                    onSelect={() => setSelectedId(block.id)}
                    onDelete={() =>
                      setBlocks((blocks) =>
                        blocks.filter(({ id }) => id !== block.id),
                      )
                    }
                  />
                ))}
              </PreviewContext>
            </SortableContext>
            {page.blocks.length === 0 && (
              <div style={{ gridColumn: '1 / -1' }}>
                Kéo khối vào đây, hoặc bấm vào khối để thêm.
              </div>
            )}
          </Canvas>

          {selected ? (
            <BlockPanel
              key={selected.id}
              block={selected}
              page={page}
              onChange={(next) =>
                setBlocks((blocks) =>
                  blocks.map((block) => (block.id === next.id ? next : block)),
                )
              }
            />
          ) : (
            <PagePanel
              page={page}
              errors={errors}
              showErrors={showErrors}
              onChange={setPage}
            />
          )}
        </div>
        <DragOverlay dropAnimation={null}>
          {drag && <div className={styles.overlay}>{drag.label}</div>}
        </DragOverlay>
      </DndContext>

      <AppModal
        title="Bỏ các thay đổi chưa lưu?"
        open={blocker.state === 'blocked'}
        okText="Bỏ thay đổi"
        okButtonProps={{ danger: true }}
        cancelText="Ở lại"
        onOk={() => blocker.proceed?.()}
        onCancel={() => blocker.reset?.()}
      >
        Nội dung vừa sửa sẽ mất nếu bạn rời trang này.
      </AppModal>
    </>
  )
}
