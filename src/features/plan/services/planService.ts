/**
 * 文件：src/features/plan/services/planService.ts
 * 模块：培养计划服务
 * 作用：封装计划列表与高校任务接口
 * 数据来源：[真实 API] /plan/*
 * 依赖：HTTP客户端
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { request } from '@/lib/http/httpClient'
import type {
  TrainingPlanList,
  TrainingPlanQuery,
  UniversityTaskList,
  UniversityTaskQuery
} from '@/features/plan/types/plan.types'

export function fetchTrainingPlans(query: TrainingPlanQuery) {
  return request<TrainingPlanList>({
    url: '/plan/list',
    method: 'get',
    params: query
  })
}

export function fetchUniversityTasks(query: UniversityTaskQuery) {
  return request<UniversityTaskList>({
    url: '/plan/task/list',
    method: 'get',
    params: query
  })
}
