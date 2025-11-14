/**
 * 文件：src/features/dashboard/types/dashboard.types.ts
 * 模块：工作台类型
 * 作用：描述工作台卡片、动作与动态数据结构
 * 数据来源：[临时硬编码] 后续可由API返回
 * 依赖：UserRole
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import type { UserRole } from '@/shared/types/user.types'

export interface StatCard {
  title: string
  value: number | string
  icon: string
  color: string
}

export interface RoleStatConfig extends Omit<StatCard, 'value'> {
  metricKey: string
  fallbackValue?: number | string
  valueFormatter?: 'percent'
}

export interface QuickAction {
  label: string
  path: string
  type?: 'primary' | 'success' | 'warning' | ''
  icon?: string
}

export interface ActivityItem {
  time: string
  content: string
}

export type DashboardOverviewMetrics = Record<string, number>

export interface DashboardOverviewResponse {
  metrics?: DashboardOverviewMetrics
  [key: string]: unknown
}

export interface RoleDashboardConfig {
  role: UserRole
  welcomeText: string
  description: string
  color: string
  icon: string
  stats: RoleStatConfig[]
  actions: QuickAction[]
}
