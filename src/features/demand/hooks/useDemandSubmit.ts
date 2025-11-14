/**
 * 文件：src/features/demand/hooks/useDemandSubmit.ts
 * 模块：需求Hook
 * 作用：管理需求提交表单的状态、校验与提交流程
 * 数据来源：[真实 API] /demand/submit
 * 依赖：Element Plus、demandService
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { reactive, ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage } from 'element-plus'
import { createDemand } from '@/features/demand/services/demandService'
import type { DemandSubmitPayload } from '@/features/demand/types/demand.types'

export function useDemandSubmit() {
  const formRef = ref<FormInstance | null>(null)
  const submitting = ref(false)

  const form = reactive<DemandSubmitPayload>({
    schoolId: 1,
    demandYear: new Date().getFullYear(),
    expectedArrivalYear: new Date().getFullYear() + 1,
    subject: '',
    positionType: 'TEACHER',
    demandCount: 1,
    educationRequirement: 'BACHELOR',
    majorRequirement: '',
    experienceRequirement: '',
    certificateRequirement: '',
    demandReason: '',
    reasonDetail: '',
    urgencyLevel: 'NORMAL',
    remark: ''
  })

  const rules: FormRules<DemandSubmitPayload> = {
    schoolId: [{ required: true, message: '请输入学校ID', trigger: 'blur' }],
    demandYear: [{ required: true, message: '请选择需求年度', trigger: 'change' }],
    subject: [{ required: true, message: '请选择学科', trigger: 'change' }],
    demandCount: [{ required: true, message: '请输入需求人数', trigger: 'blur' }]
  }

  // 中文注释：
  // submit()
  // 作用：校验表单并调用创建接口
  // 约束：
  //  - 必须在表单校验通过后执行
  // 参数：无
  // 返回：Promise<boolean>
  // 示例：
  //  const success = await submit()
  const submit = async () => {
    if (!formRef.value) return false
    const valid = await formRef.value.validate().catch(() => false)
    if (!valid) return false
    submitting.value = true
    try {
      await createDemand({
        ...form,
        demandYear: Number(form.demandYear),
        expectedArrivalYear: form.expectedArrivalYear ? Number(form.expectedArrivalYear) : undefined
      })
      ElMessage.success('提交成功')
      return true
    } finally {
      submitting.value = false
    }
  }

  const reset = () => {
    formRef.value?.resetFields()
  }

  return {
    formRef,
    form,
    rules,
    submitting,
    submit,
    reset
  }
}
