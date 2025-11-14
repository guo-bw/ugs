/**
 * 文件：src/features/plan/hooks/usePlanCenter.ts
 * 模块：培养计划Hook
 * 作用：统一管理计划与高校任务的数据、筛选与加载逻辑
 * 数据来源：[真实 API] /plan/list, /plan/task/list
 * 依赖：Element Plus消息、planService
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { reactive, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchTrainingPlans, fetchUniversityTasks } from '@/features/plan/services/planService'
import type { TrainingPlan, UniversityTask } from '@/features/plan/types/plan.types'

export function usePlanCenter() {
  const planLoading = ref(false)
  const plans = ref<TrainingPlan[]>([])
  const planSearch = reactive({
    planYear: '',
    status: ''
  })
  const planPagination = reactive({ current: 1, size: 10, total: 0 })

  const currentPlanId = ref<number | null>(null)

  const taskLoading = ref(false)
  const tasks = ref<UniversityTask[]>([])
  const taskSearch = reactive({ status: '' })
  const taskPagination = reactive({ current: 1, size: 10, total: 0 })

  const loadPlans = async () => {
    planLoading.value = true
    try {
      const { data } = await fetchTrainingPlans({
        current: planPagination.current,
        size: planPagination.size,
        planYear: planSearch.planYear || undefined,
        status: planSearch.status || undefined
      })
      plans.value = data.list
      planPagination.total = data.total
      if (!currentPlanId.value && data.list.length > 0) {
        currentPlanId.value = data.list[0].id
      }
    } catch (error) {
      ElMessage.error('加载培养计划失败')
    } finally {
      planLoading.value = false
    }
  }

  const loadTasks = async () => {
    if (!currentPlanId.value) {
      tasks.value = []
      taskPagination.total = 0
      return
    }
    taskLoading.value = true
    try {
      const { data } = await fetchUniversityTasks({
        current: taskPagination.current,
        size: taskPagination.size,
        planId: currentPlanId.value,
        status: taskSearch.status || undefined
      })
      tasks.value = data.list
      taskPagination.total = data.total
    } catch (error) {
      ElMessage.error('加载培养任务失败')
    } finally {
      taskLoading.value = false
    }
  }

  const refreshAll = async () => {
    await loadPlans()
    await loadTasks()
  }

  watch(currentPlanId, () => {
    taskPagination.current = 1
    loadTasks()
  })

  return {
    planLoading,
    plans,
    planSearch,
    planPagination,
    currentPlanId,
    loadPlans,
    taskLoading,
    tasks,
    taskSearch,
    taskPagination,
    loadTasks,
    refreshAll
  }
}
