/**
 * 文件：src/features/analytics/types/analytics.types.ts
 * 模块：analytics类型
 * 作用：定义大屏与需求统计接口结构
 * 数据来源：[真实 API] /analytics/*
 * 依赖：无
 * @created 2025-11-14
 * @modified 2025-11-14
 */
export interface DashboardMetricResponse {
  totalDemand?: number
  currentYear?: number
  demandBySubject?: Array<[string, number]>
  demandByStatus?: Array<[string, number]>
  tasksByUniversity?: Array<{ university: string; assigned: number; completed: number }>
}

export interface TrainingStatisticResponse {
  graduatedCount?: number
  tasksByUniversity?: Array<{ university: string; assigned: number; completed: number }>
}

export interface AllocationStatisticResponse {
  totalAllocations?: number
  confirmedCount?: number
  successRate?: number
  allocationByStatus?: Array<[string, number]>
}

export interface DemandStatisticResponse {
  total?: number
  year?: number
  bySubject?: Array<[string, number]>
}

export type DemandBreakdownResponse = Array<[string, number]>
