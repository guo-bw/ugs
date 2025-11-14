/**
 * 文件：src/features/analytics/services/analyticsService.ts
 * 模块：analytics服务
 * 作用：封装数据大屏与需求统计接口
 * 数据来源：[真实 API] /analytics/*
 * 依赖：HTTP客户端
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { request } from '@/lib/http/httpClient'
import type {
  AllocationStatisticResponse,
  DashboardMetricResponse,
  DemandBreakdownResponse,
  DemandStatisticResponse,
  TrainingStatisticResponse
} from '@/features/analytics/types/analytics.types'

export function fetchDashboardMetrics() {
  return request<DashboardMetricResponse>({
    url: '/analytics/dashboard',
    method: 'get'
  })
}

export function fetchTrainingStats() {
  return request<TrainingStatisticResponse>({
    url: '/analytics/training/statistics',
    method: 'get'
  })
}

export function fetchAllocationStats() {
  return request<AllocationStatisticResponse>({
    url: '/analytics/allocation/statistics',
    method: 'get'
  })
}

export function fetchDemandStats(params: { year: number }) {
  return request<DemandStatisticResponse>({
    url: '/analytics/demand/statistics',
    method: 'get',
    params
  })
}

export function fetchDemandByRegion(params: { year: number }) {
  return request<DemandBreakdownResponse>({
    url: '/analytics/demand/byRegion',
    method: 'get',
    params
  })
}

export function fetchDemandByUrgency(params: { year: number }) {
  return request<DemandBreakdownResponse>({
    url: '/analytics/demand/byUrgency',
    method: 'get',
    params
  })
}

export function fetchDemandByStatus(params: { year: number }) {
  return request<DemandBreakdownResponse>({
    url: '/analytics/demand/byStatus',
    method: 'get',
    params
  })
}
