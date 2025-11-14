/**
 * 文件：src/features/demand/services/demandService.ts
 * 模块：需求服务
 * 作用：封装需求列表、审批、撤回等API
 * 数据来源：[真实 API] /demand/*
 * 依赖：HTTP客户端
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { request } from '@/lib/http/httpClient'
import type {
  ApprovalPayload,
  DemandDetail,
  DemandListResult,
  DemandQuery,
  DemandSubmitPayload
} from '@/features/demand/types/demand.types'

// 中文注释：
// fetchDemandList(query)
// 作用：按分页与筛选条件获取需求列表
// 约束：
//  - current与size必须提供
// 参数：
//  - query: DemandQuery（必填）
// 返回：Promise<ApiResponse<DemandListResult>>
// 示例：
//  const { data } = await fetchDemandList({ current: 1, size: 10 })
export function fetchDemandList(query: DemandQuery) {
  return request<DemandListResult>({
    url: '/demand/list',
    method: 'get',
    params: query
  })
}

// 中文注释：
// approveDemand(payload)
// 作用：提交需求审批意见
// 约束：
//  - 仅审批角色可调用
// 参数：
//  - payload: ApprovalPayload
// 返回：Promise<ApiResponse<boolean>>
// 示例：
//  await approveDemand({ id, approvalAction: 'APPROVE' })
export function approveDemand(payload: ApprovalPayload) {
  return request<boolean>({
    url: `/demand/approve/${payload.id}`,
    method: 'post',
    data: payload
  })
}

// 中文注释：
// withdrawDemand(id)
// 作用：撤回指定需求
// 约束：
//  - 仅草稿/审核中允许
// 参数：
//  - id: number
// 返回：Promise<ApiResponse<boolean>>
// 示例：
//  await withdrawDemand(1)
export function withdrawDemand(id: number) {
  return request<boolean>({
    url: `/demand/withdraw/${id}`,
    method: 'post'
  })
}

// 中文注释：
// createDemand(payload)
// 作用：提交新的教师需求
// 约束：
//  - 需通过前端表单校验
// 参数：
//  - payload: DemandSubmitPayload
// 返回：Promise<DemandEntity>
export function createDemand(payload: DemandSubmitPayload) {
  return request<DemandDetail>({
    url: '/demand/submit',
    method: 'post',
    data: payload
  })
}

// 中文注释：
// fetchDemandDetail(id)
// 作用：获取需求详情
// 参数：
//  - id: number
// 返回：Promise<DemandDetail>
export function fetchDemandDetail(id: number) {
  return request<DemandDetail>({
    url: `/demand/detail/${id}`,
    method: 'get'
  })
}
