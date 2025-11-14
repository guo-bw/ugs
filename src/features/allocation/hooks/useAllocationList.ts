/**
 * 文件：src/features/allocation/hooks/useAllocationList.ts
 * 模块：分配Hook
 * 作用：管理分配列表查询、确认与详情状态
 * 数据来源：[真实 API] /allocation/*
 * 依赖：Element Plus、allocationService、userStore
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchAllocationList, schoolConfirm } from '@/features/allocation/services/allocationService'
import type { AllocationRecord } from '@/features/allocation/types/allocation.types'
import { useUserStore } from '@/shared/stores/userStore'

export function useAllocationList() {
  const userStore = useUserStore()
  const loading = ref(false)
  const records = ref<AllocationRecord[]>([])
  const filters = reactive({
    allocationYear: '',
    finalStatus: ''
  })
  const pagination = reactive({ current: 1, size: 10, total: 0 })
  const confirmDialogVisible = ref(false)
  const detailDialogVisible = ref(false)
  const currentRecord = ref<AllocationRecord | null>(null)
  const confirmForm = reactive({
    confirmStatus: 'CONFIRMED' as 'CONFIRMED' | 'REJECTED',
    opinion: ''
  })

  const isSchoolUser = computed(() => userStore.user?.userType === 'SCHOOL')

  const loadRecords = async () => {
    loading.value = true
    try {
      const { data } = await fetchAllocationList({
        current: pagination.current,
        size: pagination.size,
        allocationYear: filters.allocationYear || undefined,
        finalStatus: filters.finalStatus || undefined
      })
      records.value = data.list
      pagination.total = data.total
    } catch (error) {
      ElMessage.error('加载分配列表失败')
    } finally {
      loading.value = false
    }
  }

  const openConfirmDialog = (record: AllocationRecord) => {
    currentRecord.value = record
    confirmForm.confirmStatus = 'CONFIRMED'
    confirmForm.opinion = ''
    confirmDialogVisible.value = true
  }

  const submitConfirm = async () => {
    if (!currentRecord.value) return
    await schoolConfirm({
      id: currentRecord.value.id,
      confirmStatus: confirmForm.confirmStatus,
      opinion: confirmForm.opinion
    })
    ElMessage.success('已提交确认结果')
    confirmDialogVisible.value = false
    await loadRecords()
  }

  const openDetailDialog = (record: AllocationRecord) => {
    currentRecord.value = record
    detailDialogVisible.value = true
  }

  const resetFilters = async () => {
    filters.allocationYear = ''
    filters.finalStatus = ''
    pagination.current = 1
    await loadRecords()
  }

  return {
    loading,
    records,
    filters,
    pagination,
    confirmDialogVisible,
    detailDialogVisible,
    currentRecord,
    confirmForm,
    isSchoolUser,
    loadRecords,
    openConfirmDialog,
    submitConfirm,
    openDetailDialog,
    resetFilters
  }
}
