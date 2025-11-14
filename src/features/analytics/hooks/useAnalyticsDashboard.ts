/**
 * 文件：src/features/analytics/hooks/useAnalyticsDashboard.ts
 * 模块：analytics Hook
 * 作用：为数据大屏提供指标、列表与刷新逻辑
 * 数据来源：[真实 API] /analytics/*
 * 依赖：Element Plus、analyticsService
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import {
  fetchAllocationStats,
  fetchDashboardMetrics,
  fetchTrainingStats
} from '@/features/analytics/services/analyticsService'

export function useAnalyticsDashboard() {
  const loading = ref(false)
  const dashboardStats = reactive({ totalDemand: 0, currentYear: new Date().getFullYear() })
  const trainingStats = reactive({ graduatedCount: 0 })
  const allocationStats = reactive({ totalAllocations: 0, confirmedCount: 0, successRate: 0 })
  const demandBySubject = ref<Array<{ subject: string; count: number }>>([])
  const tasksByUniversity = ref<Array<{ university: string; assigned: number; completed: number }>>([])
  const allocationByStatus = ref<Array<{ status: string; count: number }>>([])

  const loadDashboard = async () => {
    try {
      const { data } = await fetchDashboardMetrics()
      dashboardStats.totalDemand = data.totalDemand || 0
      dashboardStats.currentYear = data.currentYear || dashboardStats.currentYear
      demandBySubject.value = (data.demandBySubject || []).map(([subject, count]) => ({ subject, count }))
      if (Array.isArray(data.tasksByUniversity)) {
        tasksByUniversity.value = data.tasksByUniversity
      }
    } catch (error) {
      ElMessage.error('加载大屏指标失败')
    }
  }

  const loadTraining = async () => {
    try {
      const { data } = await fetchTrainingStats()
      trainingStats.graduatedCount = data.graduatedCount || 0
      if (Array.isArray(data.tasksByUniversity)) {
        tasksByUniversity.value = data.tasksByUniversity
      }
    } catch (error) {
      ElMessage.error('加载培养统计失败')
    }
  }

  const loadAllocation = async () => {
    try {
      const { data } = await fetchAllocationStats()
      allocationStats.totalAllocations = data.totalAllocations || 0
      allocationStats.confirmedCount = data.confirmedCount || 0
      allocationStats.successRate = data.successRate || 0
      allocationByStatus.value = (data.allocationByStatus || []).map(([status, count]) => ({ status, count }))
    } catch (error) {
      ElMessage.error('加载分配统计失败')
    }
  }

  const loadAll = async () => {
    loading.value = true
    await Promise.all([loadDashboard(), loadTraining(), loadAllocation()])
    loading.value = false
  }

  return {
    loading,
    dashboardStats,
    trainingStats,
    allocationStats,
    demandBySubject,
    tasksByUniversity,
    allocationByStatus,
    loadAll
  }
}
