import { useEffect, useRef, useState } from 'react'
import { Alert, Flex, Form, Typography } from 'antd'
import {
  AppButton,
  AppForm,
  AppInput,
  AppModal,
  AppSelect,
  AppTag,
} from '../../components'
import { validateUrl } from '../../customPages/fieldPresets'
import {
  buildUrl,
  getParamNames,
  isValidSourceUrl,
  type DataRecord,
  type DataSource,
  type SourceKind,
} from '../../dataSources'
import { collectFields } from '../../dataSources/records'
import { fetchRecords, SourceError } from '../../dataSources/request'

const kindOptions: { value: SourceKind; label: string }[] = [
  { value: 'list', label: 'Danh sách' },
  { value: 'item', label: 'Một mục' },
]

/** Kết quả thử chỉ còn đúng khi ba giá trị này chưa đổi. */
const signatureOf = ({ url, kind, dataPath }: DataSource) =>
  JSON.stringify([url, kind, dataPath])

interface TestResult {
  signature: string
  fields: string[]
  /** Không có khi mở nguồn đã lưu, vốn đã thử trước đó. */
  record?: DataRecord
}

interface SourceModalProps {
  initial: DataSource
  onSave: (source: DataSource) => void
  onCancel: () => void
}

export function SourceModal({ initial, onSave, onCancel }: SourceModalProps) {
  const [draft, setDraft] = useState(initial)
  const [tested, setTested] = useState<TestResult | null>(
    initial.fields.length > 0
      ? { signature: signatureOf(initial), fields: initial.fields }
      : null,
  )
  const [testing, setTesting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const controller = useRef<AbortController | null>(null)
  useEffect(() => () => controller.current?.abort(), [])

  const change = (values: Partial<DataSource>) =>
    setDraft((current) => ({ ...current, ...values }))

  const urlError = !draft.url
    ? null
    : (validateUrl(draft.url) ??
      (isValidSourceUrl(draft.url)
        ? null
        : 'Tham số không được nằm trong tên miền.'))
  const paramNames = getParamNames(draft.url)
  const requestUrl =
    draft.url && !urlError ? buildUrl(draft.url, draft.sampleParams) : null
  const result = tested?.signature === signatureOf(draft) ? tested : null

  const test = async () => {
    if (requestUrl === null) return
    const current = new AbortController()
    controller.current = current
    setTesting(true)
    setError(null)
    try {
      const [record] = await fetchRecords(
        { ...draft, url: requestUrl },
        current.signal,
      )
      const fields = record ? collectFields(record) : []
      if (fields.length === 0) {
        throw new SourceError('API không có mục nào nên chưa đọc được các trường.')
      }
      setTested({ signature: signatureOf(draft), fields, record })
    } catch (cause) {
      if (current.signal.aborted) return
      setTested(null)
      setError(
        cause instanceof SourceError ? cause.message : 'Không đọc được dữ liệu.',
      )
    }
    setTesting(false)
  }

  // Thiếu giá trị mẫu thì trình sửa trang không xem trước được.
  const canSave =
    result !== null &&
    requestUrl !== null &&
    draft.name.trim() !== '' &&
    !testing

  const save = () => {
    if (!result || !canSave) return
    onSave({
      ...draft,
      name: draft.name.trim(),
      sampleParams: Object.fromEntries(
        paramNames.map((name) => [name, draft.sampleParams[name] ?? '']),
      ),
      fields: result.fields,
    })
  }

  return (
    <AppModal
      open
      width={680}
      title={initial.name ? `Sửa nguồn ${initial.name}` : 'Thêm nguồn dữ liệu'}
      okText="Lưu"
      okButtonProps={{ disabled: !canSave }}
      onOk={save}
      onCancel={onCancel}
    >
      <AppForm disabled={testing}>
        <Alert
          type="info"
          showIcon
          title="Khách nhìn thấy được địa chỉ này. Không nhập khóa bí mật."
          style={{ marginBottom: 16 }}
        />
        <Form.Item label="Tên" htmlFor="source-name" required>
          <AppInput
            id="source-name"
            value={draft.name}
            onChange={(event) => change({ name: event.target.value })}
          />
        </Form.Item>
        <Form.Item label="API trả về" htmlFor="source-kind">
          <AppSelect<SourceKind>
            id="source-kind"
            options={kindOptions}
            value={draft.kind}
            onChange={(kind) => change({ kind })}
          />
        </Form.Item>
        <Form.Item
          label="Địa chỉ API (GET)"
          htmlFor="source-url"
          required
          validateStatus={urlError ? 'error' : undefined}
          help={urlError}
          extra="Ví dụ /mock/products/{id}. Phần trong { } lấy từ tham số trên địa chỉ trang."
        >
          <AppInput
            id="source-url"
            value={draft.url}
            onChange={(event) => change({ url: event.target.value.trim() })}
          />
        </Form.Item>
        {paramNames.map((name) => (
          <Form.Item
            key={name}
            label={`Giá trị mẫu của ${name}`}
            htmlFor={`source-param-${name}`}
            required
            extra="Dùng khi thử gọi và khi xem trước trang."
          >
            <AppInput
              id={`source-param-${name}`}
              value={draft.sampleParams[name] ?? ''}
              onChange={(event) =>
                change({
                  sampleParams: {
                    ...draft.sampleParams,
                    [name]: event.target.value,
                  },
                })
              }
            />
          </Form.Item>
        ))}
        <Form.Item
          label="Vị trí dữ liệu"
          htmlFor="source-path"
          extra="Ví dụ data.items. Bỏ trống nếu API trả thẳng dữ liệu."
        >
          <AppInput
            id="source-path"
            value={draft.dataPath}
            onChange={(event) => change({ dataPath: event.target.value.trim() })}
          />
        </Form.Item>
        <AppButton
          loading={testing}
          disabled={requestUrl === null || testing}
          onClick={test}
        >
          Thử gọi
        </AppButton>
      </AppForm>
      <div aria-live="polite" style={{ marginTop: 16 }}>
        {error && <Alert type="error" showIcon title={error} />}
        {!error && !result && !testing && (
          <Typography.Text type="secondary">
            Cần thử gọi thành công trước khi lưu.
          </Typography.Text>
        )}
        {result && (
          <>
            <Typography.Paragraph>Các trường đọc được:</Typography.Paragraph>
            <Flex wrap gap="small">
              {result.fields.map((field) => (
                <AppTag key={field}>{field}</AppTag>
              ))}
            </Flex>
            {result.record && (
              <pre style={{ maxHeight: 220, overflow: 'auto' }}>
                {JSON.stringify(result.record, null, 2)}
              </pre>
            )}
          </>
        )}
      </div>
    </AppModal>
  )
}
