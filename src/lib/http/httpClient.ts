/**
 * 文件：src/lib/http/httpClient.ts
 * 模块：HTTP客户端
 * 作用：统一封装Axios实例、拦截器与错误提示，实现跨特性的解耦
 * 数据来源：[真实 API] 对接后端 /api/* 接口
 * 依赖：axios、Element Plus、shared types
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios'
import { ElMessage } from 'element-plus'
import type { ApiResponse } from '@/shared/types/common.types'

interface HttpBootstrapOptions {
  getToken?: () => string | null
  onUnauthorized?: () => void
}

const DEFAULT_TIMEOUT = 30_000
const httpInstance: AxiosInstance = axios.create({
  baseURL: '/api',
  timeout: DEFAULT_TIMEOUT
})

let bootstrapOptions: HttpBootstrapOptions = {}

// 中文注释：
// initHttpClient(options)
// 作用：注入Token读取与401处理等回调，使HTTP层与业务层解耦
// 约束：
//  - 需在应用入口（main.ts）调用一次
//  - options.onUnauthorized需幂等
// 参数：
//  - options: HttpBootstrapOptions（可选）
// 返回：void
// 示例：
//  initHttpClient({ getToken, onUnauthorized })
export function initHttpClient(options: HttpBootstrapOptions): void {
  bootstrapOptions = options
}

httpInstance.interceptors.request.use((config) => {
  const token = bootstrapOptions.getToken?.()
  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

httpInstance.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const res = response.data
    if (typeof res.code !== 'number' || res.code === 200) {
      return res
    }
    if (res.code === 401) {
      bootstrapOptions.onUnauthorized?.()
    }
    ElMessage.error(res.message || '请求失败')
    return Promise.reject(new Error(res.message || '请求失败'))
  },
  (error) => {
    const status = error?.response?.status
    if (status === 401) {
      bootstrapOptions.onUnauthorized?.()
      ElMessage.error('认证信息已失效，请重新登录')
    } else {
      ElMessage.error(error?.response?.data?.message || '网络请求异常')
    }
    return Promise.reject(error)
  }
)

// 中文注释：
// httpClient
// 作用：导出已配置的Axios实例，供服务层灵活组合
// 约束：
//  - 不直接暴露在组件中使用，必须通过service封装
// 参数：
//  - 无
// 返回：AxiosInstance
// 示例：
//  httpClient.get('/path')
export const httpClient = httpInstance

// 中文注释：
// request(config)
// 作用：对Axios请求做轻量包装，统一泛型类型
// 约束：
//  - config需包含url与method
// 参数：
//  - config: AxiosRequestConfig（必填）
// 返回：Promise<ApiResponse<T>>
// 示例：
//  const res = await request<User[]>({ url: '/users' })
export function request<T = unknown>(config: AxiosRequestConfig) {
  return httpClient.request<ApiResponse<T>>(config)
}
