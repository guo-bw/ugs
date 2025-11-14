/**
 * 文件：src/shared/types/user.types.ts
 * 模块：用户与权限类型
 * 作用：抽象系统角色、用户信息、菜单与路由元信息
 * 数据来源：[真实 API] 来自auth用户信息接口
 * 依赖：src/shared/types/common.types.ts
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import type { ApiResponse } from '@/shared/types/common.types'

export type UserRole =
  | 'SCHOOL'
  | 'UNIVERSITY'
  | 'TOWNSHIP'
  | 'COUNTY'
  | 'CITY'
  | 'PROVINCE'
  | 'ADMIN'

export interface UserInfo {
  id: number
  username: string
  realName: string
  userType: UserRole
  avatar?: string
  roles: string[]
  permissions: string[]
}

export interface LoginPayload {
  username: string
  password: string
  captcha?: string
  captchaKey?: string
}

export interface LoginResponse {
  token: string
  refreshToken: string
  expiresIn: number
  userInfo: UserInfo
}

export type LoginApiResponse = ApiResponse<LoginResponse>

export type UserInfoResponse = ApiResponse<UserInfo>

export interface MenuItem {
  path: string
  name: string
  icon?: string
  title: string
  roles: UserRole[]
  children?: MenuItem[]
}
