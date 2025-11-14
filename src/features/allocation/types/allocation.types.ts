/**
 * 文件：src/features/allocation/types/allocation.types.ts
 * 模块：分配管理类型
 * 作用：抽象分配记录、查询参数及确认请求
 * 数据来源：[真实 API] /allocation/*
 * 依赖：PageQuery、PageResult
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import type { PageQuery, PageResult } from '@/shared/types/common.types'

export interface AllocationRecord {
  id: number
  allocationNo?: string
  studentId?: number
  studentName?: string
  schoolId?: number
  schoolName?: string
  subject?: string
  positionType?: string
  allocationYear?: number
  matchScore?: number
  matchReason?: string
  allocationMethod?: 'AUTO' | 'MANUAL' | string
  schoolConfirmStatus?: 'PENDING' | 'CONFIRMED' | 'REJECTED' | string
  studentConfirmStatus?: 'PENDING' | 'CONFIRMED' | 'REJECTED' | string
  finalStatus?: 'DRAFT' | 'PENDING' | 'CONFIRMED' | 'CANCELLED' | string
  remark?: string
}

export type AllocationListResult = PageResult<AllocationRecord>

export interface AllocationQuery extends PageQuery {
  allocationYear?: string
  finalStatus?: string
}

export interface ConfirmPayload {
  id: number
  confirmStatus: 'CONFIRMED' | 'REJECTED'
  opinion?: string
}
