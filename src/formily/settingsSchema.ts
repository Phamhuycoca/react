import type { Field, Form } from '@formily/core'
import type { ISchema } from '@formily/react'
import {
  getFieldError,
  getFieldOptions,
  isFieldVisible,
  type BlockField,
  type BlockProps,
  type FieldContext,
} from '../customPages/fields'

const components = { text: 'Input', textarea: 'TextArea', select: 'Select' }

/** Chuyển khai báo trường của khối thành schema Formily. */
export function toSettingsSchema(
  fields: BlockField[],
  context: FieldContext,
): ISchema {
  return {
    type: 'object',
    properties: Object.fromEntries(
      fields.map((definition): [string, ISchema] => {
        const { name, label, kind, help, required } = definition
        const id = `block-${name}`
        return [
          name,
          {
            type: 'string',
            title: label,
            'x-decorator': 'FormItem',
            'x-decorator-props': { htmlFor: id, required, extra: help },
            'x-component': components[kind],
            'x-component-props': {
              id,
              ...(kind === 'textarea' && { rows: 5 }),
            },
            'x-validator': (
              _value: unknown,
              _rule: unknown,
              { form }: { form: Form<BlockProps> },
            ) =>
              getFieldError(definition, form.values, context) ?? '',
            'x-reactions': (field: Field) => {
              const { values } = field.form
              // `hidden` giữ lại giá trị, `none` thì xóa.
              field.display = isFieldVisible(definition, values)
                ? 'visible'
                : 'hidden'
              if (kind === 'select') {
                field.dataSource = getFieldOptions(definition, values, context)
              }
            },
          },
        ]
      }),
    ),
  }
}
