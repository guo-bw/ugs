/**
 * 文件：src/shared/types/common.types.ts
 * 模块：共享类型
 * 作用：定义通用API响应、分页结构等跨特性复用类型
 * 数据来源：[真实 API] 参照后端OpenAPI（see /openapi.json）
 * 依赖：无
 * @created 2025-11-14
 * @modified 2025-11-14
 */
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
  timestamp: number
}

export interface PageQuery {
  current: number
  size: number
}

export interface PageResult<T = unknown> {
  list: T[]
  total: number
  current: number
  size: number
  pages: number
}
