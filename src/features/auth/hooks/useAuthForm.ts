/**
 * 文件：src/features/auth/hooks/useAuthForm.ts
 * 模块：认证Hook
 * 作用：封装登录表单的状态、校验与提交流程
 * 数据来源：[真实 API] 登录接口
 * 依赖：authService、Pinia、Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { reactive, ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage } from 'element-plus'
import { login } from '@/features/auth/services/authService'
import type { LoginPayload } from '@/shared/types/user.types'
import { useUserStore } from '@/shared/stores/userStore'

// 中文注释：
// useAuthForm()
// 作用：返回登录表单的状态、规则与提交函数
// 约束：
//  - 必须在Vue组件setup中调用
// 参数：无
// 返回：{ formRef, form, rules, loading, handleSubmit }
// 示例：
//  const { handleSubmit } = useAuthForm()
export function useAuthForm() {
  const formRef = ref<FormInstance>()
  const loading = ref(false)
  const userStore = useUserStore()

  const form = reactive<LoginPayload>({
    username: '',
    password: ''
  })

  const rules: FormRules<LoginPayload> = {
    username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
    password: [
      { required: true, message: '请输入密码', trigger: 'blur' },
      { min: 6, message: '密码至少6位', trigger: 'blur' }
    ]
  }

  // 中文注释：
  // handleSubmit()
  // 作用：触发表单校验并调用登录接口，成功后写入全局状态
  // 约束：
  //  - 必须在Element Plus表单上下文中调用
  // 参数：
  //  - 无
  // 返回：Promise<boolean> 返回true代表登录成功
  // 示例：
  //  const ok = await handleSubmit()
  const handleSubmit = async (): Promise<boolean> => {
    if (!formRef.value) return false
    const valid = await formRef.value.validate()
    if (!valid) return false
    loading.value = true
    try {
      const { data } = await login(form)
      userStore.setAuth({ token: data.token, user: data.userInfo })
      ElMessage.success('登录成功')
      return true
    } finally {
      loading.value = false
    }
  }

  return {
    formRef,
    form,
    rules,
    loading,
    handleSubmit
  }
}
