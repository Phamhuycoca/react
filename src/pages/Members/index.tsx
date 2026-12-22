import { useState } from 'react'
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons'
import { Flex, Form, Popconfirm } from 'antd'
import { useAuth } from '../../auth'
import {
  AppButton,
  AppCard,
  AppForm,
  AppInput,
  AppModal,
  AppSelect,
  AppTable,
} from '../../components'
import { memberColumns, type MemberColumns } from './columns'
import {
  initialMembers,
  roleOptions,
  type Member,
  type MemberFormValues,
} from './data'

export function MembersPage() {
  const { can } = useAuth()
  const [members, setMembers] = useState(initialMembers)
  const [open, setOpen] = useState(false)
  /** Thành viên đang sửa; null là đang thêm mới. */
  const [editing, setEditing] = useState<Member | null>(null)
  const [form] = Form.useForm<MemberFormValues>()

  // Khóa vai trò khi sửa, để người không đủ quyền không tự nâng quyền được.
  const roleLocked = editing !== null && !can('members.changeRole')

  const openForm = (member: Member | null) => {
    form.resetFields()
    if (member) form.setFieldsValue(member)
    setEditing(member)
    setOpen(true)
  }

  const saveMember = (values: MemberFormValues) => {
    setMembers((current) =>
      editing
        ? current.map((member) =>
            member.id === editing.id
              ? {
                  ...member,
                  ...values,
                  role: roleLocked ? member.role : values.role,
                }
              : member,
          )
        : [...current, { ...values, id: Date.now() }],
    )
    setOpen(false)
  }

  const deleteMember = (id: number) => {
    setMembers((current) => current.filter((member) => member.id !== id))
  }

  const canUpdate = can('members.update')
  const canDelete = can('members.delete')
  const columns: MemberColumns =
    canUpdate || canDelete
      ? [
          ...memberColumns,
          {
            title: 'Thao tác',
            key: 'actions',
            width: 120,
            render: (_, member) => (
              <Flex gap="small">
                {canUpdate && (
                  <AppButton
                    type="text"
                    icon={<EditOutlined />}
                    aria-label={`Sửa ${member.name}`}
                    title="Sửa"
                    onClick={() => openForm(member)}
                  />
                )}
                {canDelete && (
                  <Popconfirm
                    title={`Xóa ${member.name}?`}
                    okText="Xóa"
                    okButtonProps={{ danger: true }}
                    onConfirm={() => deleteMember(member.id)}
                  >
                    <AppButton
                      type="text"
                      danger
                      icon={<DeleteOutlined />}
                      aria-label={`Xóa ${member.name}`}
                      title="Xóa"
                    />
                  </Popconfirm>
                )}
              </Flex>
            ),
          },
        ]
      : memberColumns

  return (
    <>
      <AppCard
        title="Danh sách thành viên"
        extra={
          can('members.create') && (
            <AppButton
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => openForm(null)}
            >
              Thêm
            </AppButton>
          )
        }
      >
        <AppTable<Member>
          rowKey="id"
          columns={columns}
          dataSource={members}
          pagination={false}
          scroll={{ x: 'max-content' }}
        />
      </AppCard>

      <AppModal
        title={editing ? 'Sửa thành viên' : 'Thêm thành viên'}
        open={open}
        okText="Lưu"
        onOk={form.submit}
        onCancel={() => setOpen(false)}
        forceRender
      >
        <AppForm<MemberFormValues> form={form} onFinish={saveMember}>
          <Form.Item
            name="name"
            label="Họ tên"
            rules={[{ required: true, whitespace: true }]}
          >
            <AppInput />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true }, { type: 'email' }]}
          >
            <AppInput />
          </Form.Item>
          <Form.Item
            name="role"
            label="Vai trò"
            rules={[{ required: true }]}
            extra={roleLocked && 'Bạn không có quyền đổi vai trò.'}
          >
            <AppSelect options={roleOptions} disabled={roleLocked} />
          </Form.Item>
        </AppForm>
      </AppModal>
    </>
  )
}
