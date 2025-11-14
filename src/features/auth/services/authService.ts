/**
 * 文件：src/features/auth/services/authService.ts
 * 模块：认证服务
 * 作用：封装登录、登出、获取用户信息接口
 * 数据来源：[真实 API] /auth/*
 * 依赖：HTTP客户端、用户类型
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { request } from '@/lib/http/httpClient'
import type { LoginPayload, LoginResponse, UserInfo } from '@/shared/types/user.types'

// 中文注释：
// login(payload)
// 作用：调用后端登录接口，获取token与用户信息
// 约束：
//  - 需在表单验证通过后调用
// 参数：
//  - payload: LoginPayload（必填）
// 返回：Promise<LoginApiResponse>
// 示例：
//  const res = await login(form)
export function login(payload: LoginPayload) {
  return request<LoginResponse>({
    url: '/auth/login',
    method: 'post',
    data: payload
  })
}

// 中文注释：
// fetchCurrentUser()
// 作用：获取当前登录用户基本信息
// 约束：
//  - 需要有效token
// 参数：
//  - 无
// 返回：Promise<UserInfoResponse>
// 示例：
//  const user = await fetchCurrentUser()
export function fetchCurrentUser() {
  return request<UserInfo>({
    url: '/auth/userInfo',
    method: 'get'
  })
}

// 中文注释：
// logout()
// 作用：请求后端登出接口，用于主动注销
// 约束：
//  - 即使接口失败也需本地清理状态
// 参数：
//  - 无
// 返回：Promise<ApiResponse<string>>
// 示例：
//  await logout()
export function logout() {
  return request<string>({
    url: '/auth/logout',
    method: 'post'
  })
}
