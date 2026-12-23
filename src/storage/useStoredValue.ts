import { useCallback, useEffect, useState } from 'react'

/**
 * Giá trị lưu trong trình duyệt, tự cập nhật khi tab khác sửa.
 * `load` và `store` phải là hàm khai báo ngoài component.
 */
export function useStoredValue<Value>(
  key: string,
  load: () => Value,
  store: (value: Value) => void,
) {
  const [value, setValue] = useState(load)

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === key || event.key === null) setValue(load())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [key, load])

  /** Có thể ném lỗi khi bộ nhớ trình duyệt đầy hoặc bị chặn. */
  const commit = useCallback(
    (next: Value) => {
      store(next)
      setValue(next)
    },
    [store],
  )

  return [value, commit] as const
}
