/**
 * 文件：src/features/system/types/user.types.ts
 * 模块：系统用户类型
 * 作用：描述系统用户、查询和创建请求
 * 数据来源：[真实 API] /system/user/*
 * 依赖：PageQuery、PageResult、UserRole
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import type { PageQuery, PageResult } from '@/shared/types/common.types'
import type { UserRole } from '@/shared/types/user.types'

export interface SystemUser {
  id: number
  username: string
  realName: string
  phone?: string
  email?: string
  userType: UserRole
  status?: 'ACTIVE' | 'DISABLED' | 'LOCKED' | string
  lastLoginTime?: string
  lastLoginIp?: string
  loginCount?: number
  createTime?: string
  updateTime?: string
}

export type SystemUserList = PageResult<SystemUser>

export interface UserQuery extends PageQuery {
  userType?: UserRole
  keyword?: string
}

export interface CreateUserPayload {
  username: string
  password: string
  realName: string
  phone?: string
  email?: string
  userType: UserRole
}
