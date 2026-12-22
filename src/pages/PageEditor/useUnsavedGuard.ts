import { useEffect, useRef } from 'react'
import { useBlocker } from 'react-router'

/** Chặn rời trang khi còn thay đổi chưa lưu. Gọi `allowLeave` sau khi lưu. */
export function useUnsavedGuard(dirty: boolean) {
  const allowed = useRef(false)
  const blocker = useBlocker(() => dirty && !allowed.current)

  useEffect(() => {
    if (!dirty) return
    const onBeforeUnload = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [dirty])

  return {
    blocker,
    allowLeave: () => {
      allowed.current = true
    },
  }
}
