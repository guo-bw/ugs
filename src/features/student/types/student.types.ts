/**
 * 文件：src/features/student/types/student.types.ts
 * 模块：学生管理类型
 * 作用：定义学生信息及查询结构
 * 数据来源：[真实 API] /student/*
 * 依赖：PageQuery、PageResult
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import type { PageQuery, PageResult } from '@/shared/types/common.types'

export interface StudentEntity {
  id: number
  studentNo: string
  name: string
  gender?: 'MALE' | 'FEMALE'
  universityName?: string
  major?: string
  subject?: string
  enrollmentYear?: number
  graduationYear?: number
  educationLevel?: string
  gpa?: number
  ranking?: number
  allocationStatus?: string
  phone?: string
  email?: string
  remark?: string
}

export type StudentListResult = PageResult<StudentEntity>

export interface StudentQuery extends PageQuery {
  enrollmentYear?: string
  allocationStatus?: string
  keyword?: string
}
