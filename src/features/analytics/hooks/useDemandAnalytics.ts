/**
 * 文件：src/features/analytics/hooks/useDemandAnalytics.ts
 * 模块：需求统计Hook
 * 作用：拉取按学科/地区/紧急度/审核状态的统计数据
 * 数据来源：[真实 API] /analytics/demand/*
 * 依赖：Element Plus、analyticsService
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import {
  fetchDemandByRegion,
  fetchDemandByStatus,
  fetchDemandByUrgency,
  fetchDemandStats
} from '@/features/analytics/services/analyticsService'

export function useDemandAnalytics() {
  const selectedYear = ref(new Date().getFullYear())
  const loading = ref(false)
  const statistics = reactive({ total: 0, year: selectedYear.value })
  const statusCards = reactive({ approved: 0, pending: 0, draft: 0 })
  const subjectStats = ref<Array<{ subject: string; count: number }>>([])
  const regionStats = ref<Array<{ region: string; count: number }>>([])
  const urgencyStats = ref<Array<{ level: string; count: number }>>([])
  const flowStatusStats = ref<Array<{ status: string; count: number }>>([])

  const loadBasicStats = async () => {
    const { data } = await fetchDemandStats({ year: selectedYear.value })
    statistics.total = data.total || 0
    statistics.year = data.year || selectedYear.value
    subjectStats.value = (data.bySubject || []).map(([subject, count]) => ({ subject, count }))
  }

  const loadRegionStats = async () => {
    const { data } = await fetchDemandByRegion({ year: selectedYear.value })
    regionStats.value = data.map(([region, count]) => ({ region, count }))
  }

  const loadUrgencyStats = async () => {
    const { data } = await fetchDemandByUrgency({ year: selectedYear.value })
    urgencyStats.value = data.map(([level, count]) => ({ level, count }))
  }

  const loadStatusStats = async () => {
    const { data } = await fetchDemandByStatus({ year: selectedYear.value })
    flowStatusStats.value = data.map(([status, count]) => ({ status, count }))
    const map = flowStatusStats.value.reduce<Record<string, number>>((acc, item) => {
      acc[item.status] = item.count
      return acc
    }, {})
    statusCards.approved = map.APPROVED || 0
    statusCards.pending = map.PENDING || 0
    statusCards.draft = map.DRAFT || 0
  }

  const loadAll = async () => {
    loading.value = true
    try {
      await Promise.all([
        loadBasicStats(),
        loadRegionStats(),
        loadUrgencyStats(),
        loadStatusStats()
      ])
    } catch (error) {
      ElMessage.error('加载需求统计失败')
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    selectedYear,
    statistics,
    statusCards,
    subjectStats,
    regionStats,
    urgencyStats,
    flowStatusStats,
    loadAll
  }
}
