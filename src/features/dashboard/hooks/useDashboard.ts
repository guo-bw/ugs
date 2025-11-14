/**
 * 文件：src/features/dashboard/hooks/useDashboard.ts
 * 模块：工作台Hook
 * 作用：汇总角色配置与最近动态数据
 * 数据来源：[混合模式] 本地配置 + TODO: 后端活动接口
 * 依赖：dashboardService、userStore
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { computed, ref, watch } from 'vue'
import { useUserStore } from '@/shared/stores/userStore'
import {
  fetchDashboardOverview,
  fetchRecentActivities,
  getRoleDashboardConfig
} from '@/features/dashboard/services/dashboardService'
import type {
  ActivityItem,
  DashboardOverviewMetrics,
  RoleDashboardConfig,
  RoleStatConfig,
  StatCard
} from '@/features/dashboard/types/dashboard.types'
import type { UserRole } from '@/shared/types/user.types'

// 中文注释：
// useDashboard()
// 作用：提供Dashboard所需的配置与动态数据
// 约束：
//  - 依赖userStore中的用户角色
// 参数：
//  - 无
// 返回：{ config, activities, loadingActivities, loadActivities }
// 示例：
//  const { config } = useDashboard()
export function useDashboard() {
  const userStore = useUserStore()
  const activities = ref<ActivityItem[]>([])
  const loadingActivities = ref(false)
  const loadingOverview = ref(false)
  const metrics = ref<DashboardOverviewMetrics>({})

  const role = computed<UserRole>(() => userStore.user?.userType || 'ADMIN')
  const config = computed<RoleDashboardConfig>(() => getRoleDashboardConfig(role.value))

  const formatMetricValue = (stat: RoleStatConfig): number | string => {
    const rawValue = metrics.value[stat.metricKey]
    if (stat.valueFormatter === 'percent') {
      const percent = typeof rawValue === 'number' ? rawValue : 0
      return `${percent.toFixed(1)}%`
    }
    if (typeof rawValue === 'number' || typeof rawValue === 'string') {
      return rawValue
    }
    return stat.fallbackValue ?? 0
  }

  const statCards = computed<StatCard[]>(() =>
    config.value.stats.map((stat) => ({
      title: stat.title,
      icon: stat.icon,
      color: stat.color,
      value: formatMetricValue(stat)
    }))
  )

  const loadOverview = async (force = false) => {
    loadingOverview.value = true
    try {
      metrics.value = await fetchDashboardOverview(role.value, force)
    } finally {
      loadingOverview.value = false
    }
  }

  // 中文注释：
  // loadActivities()
  // 作用：加载最近动态列表
  // 约束：
  //  - 当前使用模拟数据
  // 参数：
  //  - 无
  // 返回：Promise<void>
  // 示例：
  //  await loadActivities()
  const loadActivities = async (force = false) => {
    loadingActivities.value = true
    try {
      activities.value = await fetchRecentActivities(role.value, force)
    } finally {
      loadingActivities.value = false
    }
  }

  watch(
    role,
    () => {
      loadOverview(true)
      loadActivities(true)
    },
    { immediate: true }
  )

  return {
    config,
    statCards,
    activities,
    loadingOverview,
    loadingActivities,
    loadActivities,
    reloadOverview: () => loadOverview(true)
  }
}
