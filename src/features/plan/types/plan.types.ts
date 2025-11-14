/**
 * 文件：src/features/plan/types/plan.types.ts
 * 模块：培养计划类型
 * 作用：描述培养计划与高校任务结构
 * 数据来源：[真实 API] /plan/*
 * 依赖：PageQuery、PageResult
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import type { PageQuery, PageResult } from '@/shared/types/common.types'

export interface TrainingPlan {
  id: number
  planNo?: string
  planYear: number
  planName: string
  subject: string
  totalCount: number
  allocatedCount?: number
  completedCount?: number
  status?: 'DRAFT' | 'PUBLISHED' | 'IN_PROGRESS' | 'COMPLETED'
  createTime?: string
}

export type TrainingPlanList = PageResult<TrainingPlan>

export interface TrainingPlanQuery extends PageQuery {
  planYear?: string
  status?: string
}

export interface UniversityTask {
  id: number
  planId: number
  planNo?: string
  universityName?: string
  subject?: string
  assignedCount: number
  completedCount?: number
  status?: 'ASSIGNED' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED'
}

export type UniversityTaskList = PageResult<UniversityTask>

export interface UniversityTaskQuery extends PageQuery {
  planId?: number
  status?: string
}
