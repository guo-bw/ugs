/**
 * 文件：src/features/allocation/services/allocationService.ts
 * 模块：分配管理服务
 * 作用：封装分配列表与确认相关接口
 * 数据来源：[真实 API] /allocation/*
 * 依赖：HTTP客户端
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { request } from '@/lib/http/httpClient'
import type {
  AllocationListResult,
  AllocationQuery,
  AllocationRecord,
  ConfirmPayload
} from '@/features/allocation/types/allocation.types'

export function fetchAllocationList(query: AllocationQuery) {
  return request<AllocationListResult>({
    url: '/allocation/list',
    method: 'get',
    params: query
  })
}

export function schoolConfirm(payload: ConfirmPayload) {
  return request<string>({
    url: `/allocation/school/confirm/${payload.id}`,
    method: 'post',
    params: {
      confirmStatus: payload.confirmStatus,
      opinion: payload.opinion
    }
  })
}

export function studentConfirm(payload: ConfirmPayload) {
  return request<string>({
    url: `/allocation/student/confirm/${payload.id}`,
    method: 'post',
    params: {
      confirmStatus: payload.confirmStatus,
      opinion: payload.opinion
    }
  })
}
