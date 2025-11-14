/**
 * 文件：src/features/system/hooks/useSystemUsers.ts
 * 模块：系统用户Hook
 * 作用：管理用户列表、创建、详情及操作
 * 数据来源：[真实 API] /system/user/*
 * 依赖：Element Plus、systemUserService
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { reactive, ref } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import {
  createSystemUser,
  deleteSystemUser,
  fetchSystemUsers,
  resetSystemUserPassword
} from '@/features/system/services/systemUserService'
import type { CreateUserPayload, SystemUser } from '@/features/system/types/user.types'

export function useSystemUsers() {
  const loading = ref(false)
  const submitting = ref(false)
  const records = ref<SystemUser[]>([])
  const filters = reactive({ userType: '', keyword: '' })
  const pagination = reactive({ current: 1, size: 10, total: 0 })
  const detailDialogVisible = ref(false)
  const createDialogVisible = ref(false)
  const currentUser = ref<SystemUser | null>(null)
  const formRef = ref<FormInstance>()
  const form = reactive<CreateUserPayload>({
    username: '',
    password: '',
    realName: '',
    phone: '',
    email: '',
    userType: 'SCHOOL'
  })

  const rules: FormRules<CreateUserPayload> = {
    username: [
      { required: true, message: '请输入用户名', trigger: 'blur' },
      { min: 4, max: 20, message: '4~20 个字符', trigger: 'blur' }
    ],
    password: [
      { required: true, message: '请输入密码', trigger: 'blur' },
      { min: 6, message: '至少 6 位', trigger: 'blur' }
    ],
    realName: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
    userType: [{ required: true, message: '请选择用户类型', trigger: 'change' }]
  }

  const loadUsers = async () => {
    loading.value = true
    try {
      const { data } = await fetchSystemUsers({
        current: pagination.current,
        size: pagination.size,
        userType: filters.userType || undefined,
        keyword: filters.keyword || undefined
      })
      records.value = data.list
      pagination.total = data.total
    } catch (error) {
      ElMessage.error('加载用户列表失败')
    } finally {
      loading.value = false
    }
  }

  const openCreateDialog = () => {
    form.username = ''
    form.password = ''
    form.realName = ''
    form.phone = ''
    form.email = ''
    form.userType = 'SCHOOL'
    createDialogVisible.value = true
  }

  const submitCreate = async () => {
    if (!formRef.value) return
    const valid = await formRef.value.validate().catch(() => false)
    if (!valid) return
    submitting.value = true
    try {
      await createSystemUser(form)
      ElMessage.success('用户创建成功')
      createDialogVisible.value = false
      await loadUsers()
    } finally {
      submitting.value = false
    }
  }

  const openDetailDialog = (user: SystemUser) => {
    currentUser.value = user
    detailDialogVisible.value = true
  }

  const resetPassword = async (user: SystemUser) => {
    await ElMessageBox.prompt(`请输入为 ${user.username} 重置的新密码`, '重置密码', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputType: 'password'
    }).then(async ({ value }) => {
      await resetSystemUserPassword(user.id, value)
      ElMessage.success('密码已重置')
    }).catch(() => {})
  }

  const removeUser = async (user: SystemUser) => {
    await ElMessageBox.confirm(`确定删除用户 ${user.username} 吗？`, '提示', {
      confirmButtonText: '删除',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await deleteSystemUser(user.id)
    ElMessage.success('用户已删除')
    await loadUsers()
  }

  return {
    loading,
    submitting,
    records,
    filters,
    pagination,
    detailDialogVisible,
    createDialogVisible,
    currentUser,
    form,
    formRef,
    rules,
    loadUsers,
    openCreateDialog,
    submitCreate,
    openDetailDialog,
    resetPassword,
    removeUser
  }
}
