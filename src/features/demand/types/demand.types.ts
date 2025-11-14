/**
 * 文件：src/features/demand/types/demand.types.ts
 * 模块：需求管理类型
 * 作用：约束需求实体、查询与审批结构
 * 数据来源：[真实 API] /demand/*
 * 依赖：PageQuery、PageResult
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import type { PageQuery, PageResult } from '@/shared/types/common.types'

export interface DemandEntity {
  id: number
  demandNo: string
  schoolName: string
  subject: string
  demandYear: number
  demandCount: number
  urgencyLevel: 'URGENT' | 'HIGH' | 'NORMAL'
  flowStatus: 'DRAFT' | 'PENDING' | 'APPROVED' | 'REJECTED'
  createTime: string
}

export type DemandListResult = PageResult<DemandEntity>

export interface DemandQuery extends PageQuery {
  demandYear?: string
  subject?: string
  flowStatus?: string
}

export interface ApprovalPayload {
  id: number
  approvalAction: 'APPROVE' | 'REJECT' | 'RETURN'
  approvalOpinion?: string
}

export interface DemandSubmitPayload {
  schoolId: number
  demandYear: number
  expectedArrivalYear?: number
  subject: string
  positionType?: string
  demandCount: number
  educationRequirement?: string
  majorRequirement?: string
  experienceRequirement?: string
  certificateRequirement?: string
  demandReason?: string
  reasonDetail?: string
  urgencyLevel?: 'URGENT' | 'HIGH' | 'NORMAL'
  remark?: string
}

export interface ApprovalRecord {
  approvalAction: 'APPROVE' | 'REJECT' | 'RETURN'
  approvalOpinion?: string
  approvalTime?: string
  approverName?: string
  approverLevel?: string
}

export interface DemandDetail extends DemandEntity {
  schoolInfo?: {
    schoolName?: string
    regionCode?: string
  }
  expectedArrivalYear?: number
  positionType?: string
  educationRequirement?: string
  majorRequirement?: string
  experienceRequirement?: string
  certificateRequirement?: string
  demandReason?: string
  reasonDetail?: string
  remark?: string
  approvalRecords?: ApprovalRecord[]
}
