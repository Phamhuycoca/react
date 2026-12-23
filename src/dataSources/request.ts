import { isRecord } from '../storage/isRecord'
import { mockRequest } from './mock'
import { getPath } from './records'
import type { DataRecord, DataSource } from './types'

const TIMEOUT = 15_000

export type SourceRequest = Pick<DataSource, 'url' | 'kind' | 'dataPath'>

/** Lỗi có nội dung hiển thị được cho người dùng. */
export class SourceError extends Error {
  readonly status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.status = status
  }
}

async function requestJson(url: string, signal: AbortSignal): Promise<unknown> {
  if (url.startsWith('/mock/')) {
    const { status, body } = await mockRequest(url, signal)
    if (status !== 200) throw new SourceError(`API trả về lỗi ${status}.`, status)
    return body
  }

  let response: Response
  try {
    response = await fetch(url, { method: 'GET', credentials: 'omit', signal })
  } catch (cause) {
    if (signal.aborted) throw cause
    throw new SourceError('Không kết nối được tới API.')
  }
  if (!response.ok) {
    throw new SourceError(`API trả về lỗi ${response.status}.`, response.status)
  }
  try {
    return await response.json()
  } catch (cause) {
    if (signal.aborted) throw cause
    throw new SourceError('API không trả về JSON.')
  }
}

/**
 * Gọi API đã thay đủ tham số. Nguồn loại `item` cho đúng một phần tử.
 * Ném SourceError, hoặc lỗi hủy khi `signal` bị hủy.
 */
export async function fetchRecords(
  { url, kind, dataPath }: SourceRequest,
  signal: AbortSignal,
): Promise<DataRecord[]> {
  const timeout = AbortSignal.timeout(TIMEOUT)
  let body: unknown
  try {
    body = await requestJson(url, AbortSignal.any([signal, timeout]))
  } catch (cause) {
    if (timeout.aborted && !signal.aborted) {
      throw new SourceError('API phản hồi quá lâu.')
    }
    throw cause
  }

  const data = getPath(body, dataPath)
  const place = dataPath ? `tại "${dataPath}"` : 'trong phản hồi'
  if (kind === 'list') {
    if (!Array.isArray(data)) {
      throw new SourceError(`Không thấy danh sách ${place}.`)
    }
    return data.filter(isRecord)
  }
  if (!isRecord(data)) throw new SourceError(`Không thấy dữ liệu ${place}.`)
  return [data]
}
