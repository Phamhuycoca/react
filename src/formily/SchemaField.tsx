import { isField } from '@formily/core'
import { connect, createSchemaField, mapProps } from '@formily/react'
import { AppInput, AppSelect, AppTextArea } from '../components'
import { FormItem } from './FormItem'

/**
 * Nối component của dự án với Formily. Thêm loại ô nhập mới tại đây.
 * Không dùng @formily/antd-v5 vì gói đó chưa hỗ trợ antd 6.
 */
export const SchemaField = createSchemaField({
  components: {
    FormItem: connect(
      FormItem,
      mapProps({ title: 'label' }, (props, field) => ({
        ...props,
        error: isField(field) ? field.selfErrors.join(' ') : undefined,
      })),
    ),
    Input: connect(AppInput),
    TextArea: connect(AppTextArea),
    Select: connect(AppSelect, mapProps({ dataSource: 'options' })),
  },
})
