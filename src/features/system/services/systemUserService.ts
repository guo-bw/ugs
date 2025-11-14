/**
 * 文件：src/features/system/services/systemUserService.ts
 * 模块：系统用户服务
 * 作用：封装用户列表、创建、重置密码与删除接口
 * 数据来源：[真实 API] /system/user/*
 * 依赖：HTTP客户端
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { request } from '@/lib/http/httpClient'
import type {
  CreateUserPayload,
  SystemUser,
  SystemUserList,
  UserQuery
} from '@/features/system/types/user.types'

export function fetchSystemUsers(query: UserQuery) {
  return request<SystemUserList>({
    url: '/system/user/list',
    method: 'get',
    params: query
  })
}

export function createSystemUser(payload: CreateUserPayload) {
  return request<SystemUser>({
    url: '/system/user/create',
    method: 'post',
    data: payload
  })
}

export function resetSystemUserPassword(id: number, newPassword: string) {
  return request<string>({
    url: `/system/user/resetPassword/${id}`,
    method: 'post',
    params: { newPassword }
  })
}

export function deleteSystemUser(id: number) {
  return request<string>({
    url: `/system/user/delete/${id}`,
    method: 'delete'
  })
}
