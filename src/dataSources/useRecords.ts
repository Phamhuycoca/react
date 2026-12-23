import { useEffect, useState } from 'react'
import { fetchRecords, SourceError, type SourceRequest } from './request'
import { buildUrl } from './template'
import type { DataRecord, DataSource } from './types'

export type RecordsState =
  | { status: 'missing' }
  | { status: 'loading' }
  | { status: 'error'; error: SourceError; retry: () => void }
  | { status: 'ready'; records: DataRecord[] }

type Result = { key: string } & (
  | { records: DataRecord[]; error?: undefined }
  | { error: SourceError }
)

/** `missing`: chưa chọn nguồn hoặc thiếu tham số, nên không gọi API. */
export function useRecords(
  source: DataSource | undefined,
  params: Record<string, string>,
): RecordsState {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<Result | null>(null)

  const url = source ? buildUrl(source.url, params) : null
  // Chuỗi thay cho object để chỉ gọi lại khi nội dung yêu cầu thay đổi.
  const request =
    source && url !== null
      ? JSON.stringify({
          url,
          kind: source.kind,
          dataPath: source.dataPath,
        } satisfies SourceRequest)
      : null
  const key = `${attempt}:${request}`

  useEffect(() => {
    if (request === null) return
    const controller = new AbortController()
    fetchRecords(JSON.parse(request) as SourceRequest, controller.signal).then(
      (records) => {
        if (!controller.signal.aborted) setResult({ key, records })
      },
      (cause: unknown) => {
        if (controller.signal.aborted) return
        const error =
          cause instanceof SourceError
            ? cause
            : new SourceError('Không đọc được dữ liệu.')
        setResult({ key, error })
      },
    )
    return () => controller.abort()
  }, [request, key])

  if (request === null) return { status: 'missing' }
  if (result?.key !== key) return { status: 'loading' }
  if (result.error) {
    return {
      status: 'error',
      error: result.error,
      retry: () => setAttempt((value) => value + 1),
    }
  }
  return { status: 'ready', records: result.records }
}
