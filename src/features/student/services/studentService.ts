/**
 * 文件：src/features/student/services/studentService.ts
 * 模块：学生服务
 * 作用：封装学生列表查询接口
 * 数据来源：[真实 API] /student/list
 * 依赖：HTTP客户端
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { request } from '@/lib/http/httpClient'
import type { StudentListResult, StudentQuery } from '@/features/student/types/student.types'

export function fetchStudentList(query: StudentQuery) {
  return request<StudentListResult>({
    url: '/student/list',
    method: 'get',
    params: query
  })
}
