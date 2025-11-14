/**
 * 文件：src/features/onboarding/hooks/useOnboardingList.ts
 * 模块：报到Hook
 * 作用：管理报到列表筛选、审核、确认逻辑
 * 数据来源：[真实 API] /onboarding/*
 * 依赖：Element Plus、onboardingService
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import {
  auditOnboardingMaterial,
  confirmOnboardingArrival,
  fetchOnboardingList
} from '@/features/onboarding/services/onboardingService'
import type { OnboardingRecord } from '@/features/onboarding/types/onboarding.types'

export function useOnboardingList() {
  const loading = ref(false)
  const records = ref<OnboardingRecord[]>([])
  const filters = reactive({ onboardingStatus: '', year: '' })
  const pagination = reactive({ current: 1, size: 10, total: 0 })
  const auditDialogVisible = ref(false)
  const detailDialogVisible = ref(false)
  const currentRecord = ref<OnboardingRecord | null>(null)
  const auditForm = reactive({
    idCardSubmitted: false,
    diplomaSubmitted: false,
    degreeSubmitted: false,
    certificateSubmitted: false,
    notes: ''
  })

  const loadRecords = async () => {
    loading.value = true
    try {
      const { data } = await fetchOnboardingList({
        current: pagination.current,
        size: pagination.size,
        onboardingStatus: filters.onboardingStatus || undefined,
        year: filters.year || undefined
      })
      records.value = data.list
      pagination.total = data.total
    } catch (error) {
      ElMessage.error('加载报到数据失败')
    } finally {
      loading.value = false
    }
  }

  const openAuditDialog = (record: OnboardingRecord) => {
    currentRecord.value = record
    auditForm.idCardSubmitted = Boolean(record.idCardSubmitted)
    auditForm.diplomaSubmitted = Boolean(record.diplomaSubmitted)
    auditForm.degreeSubmitted = Boolean(record.degreeSubmitted)
    auditForm.certificateSubmitted = Boolean(record.certificateSubmitted)
    auditForm.notes = record.notes || ''
    auditDialogVisible.value = true
  }

  const submitAudit = async () => {
    if (!currentRecord.value) return
    await auditOnboardingMaterial({
      id: currentRecord.value.id,
      ...auditForm
    })
    ElMessage.success('材料审核结果已提交')
    auditDialogVisible.value = false
    await loadRecords()
  }

  const confirmArrival = async (record: OnboardingRecord) => {
    await confirmOnboardingArrival({ id: record.id })
    ElMessage.success('到岗信息已确认')
    await loadRecords()
  }

  const openDetailDialog = (record: OnboardingRecord) => {
    currentRecord.value = record
    detailDialogVisible.value = true
  }

  const resetFilters = async () => {
    filters.onboardingStatus = ''
    filters.year = ''
    pagination.current = 1
    await loadRecords()
  }

  return {
    loading,
    records,
    filters,
    pagination,
    auditDialogVisible,
    detailDialogVisible,
    currentRecord,
    auditForm,
    loadRecords,
    openAuditDialog,
    submitAudit,
    confirmArrival,
    openDetailDialog,
    resetFilters
  }
}
