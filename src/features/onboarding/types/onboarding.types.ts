/**
 * 文件：src/features/onboarding/types/onboarding.types.ts
 * 模块：报到管理类型
 * 作用：定义报到列表项、查询与审核请求结构
 * 数据来源：[真实 API] /onboarding/*
 * 依赖：PageQuery、PageResult
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import type { PageQuery, PageResult } from '@/shared/types/common.types'

export interface OnboardingRecord {
  id: number
  studentName?: string
  expectedArrivalDate?: string
  actualArrivalDate?: string
  onboardingStatus?: 'PENDING' | 'ARRIVED' | 'DELAYED' | 'ABSENT' | string
  idCardSubmitted?: boolean | number
  diplomaSubmitted?: boolean | number
  degreeSubmitted?: boolean | number
  certificateSubmitted?: boolean | number
  contractSigned?: boolean | number
  trainingCompleted?: boolean | number
  notes?: string
}

export type OnboardingListResult = PageResult<OnboardingRecord>

export interface OnboardingQuery extends PageQuery {
  onboardingStatus?: string
  year?: string
}

export interface MaterialAuditPayload {
  id: number
  idCardSubmitted?: boolean
  diplomaSubmitted?: boolean
  degreeSubmitted?: boolean
  certificateSubmitted?: boolean
  notes?: string
}

export interface ArrivalConfirmPayload {
  id: number
  notes?: string
}
