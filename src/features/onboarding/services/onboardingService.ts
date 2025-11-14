/**
 * 文件：src/features/onboarding/services/onboardingService.ts
 * 模块：报到管理服务
 * 作用：封装报到列表、审核与确认接口
 * 数据来源：[真实 API] /onboarding/*
 * 依赖：HTTP客户端
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { request } from '@/lib/http/httpClient'
import type {
  ArrivalConfirmPayload,
  MaterialAuditPayload,
  OnboardingListResult,
  OnboardingQuery
} from '@/features/onboarding/types/onboarding.types'

export function fetchOnboardingList(query: OnboardingQuery) {
  return request<OnboardingListResult>({
    url: '/onboarding/list',
    method: 'get',
    params: query
  })
}

export function auditOnboardingMaterial(payload: MaterialAuditPayload) {
  return request<void>({
    url: `/onboarding/audit/${payload.id}`,
    method: 'post',
    data: {
      idCardSubmitted: payload.idCardSubmitted,
      diplomaSubmitted: payload.diplomaSubmitted,
      degreeSubmitted: payload.degreeSubmitted,
      certificateSubmitted: payload.certificateSubmitted,
      notes: payload.notes
    }
  })
}

export function confirmOnboardingArrival(payload: ArrivalConfirmPayload) {
  return request<void>({
    url: `/onboarding/confirm/${payload.id}`,
    method: 'post',
    params: { notes: payload.notes }
  })
}
