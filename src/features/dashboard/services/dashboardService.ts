/**
 * 文件：src/features/dashboard/services/dashboardService.ts
 * 模块：工作台服务
 * 作用：封装角色配置、仪表盘统计与动态接口
 * 数据来源：[真实 API] /analytics/dashboard, /analytics/dashboard/activities
 * 依赖：dashboard类型、UserRole、HTTP客户端
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { request } from '@/lib/http/httpClient'
import type {
  ActivityItem,
  DashboardOverviewMetrics,
  DashboardOverviewResponse,
  RoleDashboardConfig
} from '@/features/dashboard/types/dashboard.types'
import type { UserRole } from '@/shared/types/user.types'

const CACHE_TTL = 5 * 60 * 1000

type CacheRecord<T> = {
  expiresAt: number
  value: T
}

const overviewCache = new Map<UserRole, CacheRecord<DashboardOverviewMetrics>>()
const activityCache = new Map<UserRole, CacheRecord<ActivityItem[]>>()

const DEFAULT_METRICS: DashboardOverviewMetrics = {}

const roleConfigMap: Record<UserRole, RoleDashboardConfig> = {
  SCHOOL: {
    role: 'SCHOOL',
    welcomeText: '欢迎使用学校管理工作台',
    description: '提交教师需求、查看分配与报到',
    color: '#9c27b0',
    icon: 'School',
    stats: [
      { title: '待提交需求', metricKey: 'pendingDemandCount', icon: 'Document', color: '#f59e0b' },
      { title: '审核中需求', metricKey: 'reviewingDemandCount', icon: 'Document', color: '#3b82f6' },
      { title: '待接收教师', metricKey: 'waitingTeacherCount', icon: 'User', color: '#10b981' },
      { title: '已报到教师', metricKey: 'reportedTeacherCount', icon: 'Checked', color: '#6366f1' }
    ],
    actions: [
      { label: '提交需求', path: '/demand/submit', type: 'primary', icon: 'Document' },
      { label: '需求列表', path: '/demand/list', icon: 'Document' },
      { label: '分配结果', path: '/allocation/list', icon: 'Connection' }
    ]
  },
  UNIVERSITY: {
    role: 'UNIVERSITY',
    welcomeText: '高校管理工作台',
    description: '管理培养计划与学生档案',
    color: '#e91e63',
    icon: 'School',
    stats: [
      { title: '培养任务', metricKey: 'trainingTaskCount', icon: 'Calendar', color: '#f59e0b' },
      { title: '在培学生', metricKey: 'studentTrainingCount', icon: 'User', color: '#3b82f6' },
      { title: '已分配学生', metricKey: 'studentAllocatedCount', icon: 'Connection', color: '#10b981' },
      { title: '待报到学生', metricKey: 'studentOnboardingCount', icon: 'Checked', color: '#6366f1' }
    ],
    actions: [
      { label: '培养计划', path: '/plan/list', type: 'primary', icon: 'Calendar' },
      { label: '学生管理', path: '/student/list', icon: 'User' }
    ]
  },
  TOWNSHIP: {
    role: 'TOWNSHIP',
    welcomeText: '乡镇教研工作台',
    description: '审核学校需求与数据统计',
    color: '#2196f3',
    icon: 'DataAnalysis',
    stats: [
      { title: '待审核需求', metricKey: 'pendingDemandCount', icon: 'Document', color: '#f59e0b' },
      { title: '辖区学校', metricKey: 'regionSchoolCount', icon: 'School', color: '#3b82f6' },
      { title: '教师总数', metricKey: 'teacherTotalCount', icon: 'User', color: '#10b981' },
      { title: '数据任务', metricKey: 'dataTaskCount', icon: 'DataAnalysis', color: '#6366f1' }
    ],
    actions: [
      { label: '审核需求', path: '/demand/list', type: 'primary', icon: 'Document' },
      { label: '需求统计', path: '/analytics/demand', icon: 'DataAnalysis' }
    ]
  },
  COUNTY: {
    role: 'COUNTY',
    welcomeText: '县级教育局工作台',
    description: '统筹需求与数据大屏',
    color: '#2563eb',
    icon: 'DataAnalysis',
    stats: [
      { title: '待审核需求', metricKey: 'pendingDemandCount', icon: 'Document', color: '#f59e0b' },
      {
        title: '需求通过率',
        metricKey: 'demandPassRate',
        valueFormatter: 'percent',
        fallbackValue: '0%',
        icon: 'DataAnalysis',
        color: '#10b981'
      },
      { title: '辖区学校', metricKey: 'regionSchoolCount', icon: 'School', color: '#3b82f6' },
      { title: '教师总数', metricKey: 'teacherTotalCount', icon: 'User', color: '#6366f1' }
    ],
    actions: [
      { label: '审核需求', path: '/demand/list', type: 'primary', icon: 'Document' },
      { label: '数据大屏', path: '/analytics/dashboard', icon: 'DataAnalysis' }
    ]
  },
  CITY: {
    role: 'CITY',
    welcomeText: '市级教育局工作台',
    description: '审核需求+数据统筹',
    color: '#1d4ed8',
    icon: 'DataAnalysis',
    stats: [
      { title: '待审核需求', metricKey: 'pendingDemandCount', icon: 'Document', color: '#f59e0b' },
      { title: '完成分配', metricKey: 'allocationCompletedCount', icon: 'Connection', color: '#10b981' },
      { title: '覆盖学校', metricKey: 'regionSchoolCount', icon: 'School', color: '#3b82f6' },
      { title: '重点学科', metricKey: 'keySubjectCount', icon: 'Calendar', color: '#6366f1' }
    ],
    actions: [
      { label: '需求统计', path: '/analytics/demand', icon: 'DataAnalysis' },
      { label: '数据大屏', path: '/analytics/dashboard', icon: 'DataAnalysis' }
    ]
  },
  PROVINCE: {
    role: 'PROVINCE',
    welcomeText: '省级统筹中心',
    description: '统筹培养、分配、系统管理',
    color: '#0ea5e9',
    icon: 'DataAnalysis',
    stats: [
      { title: '培养计划', metricKey: 'trainingPlanCount', icon: 'Calendar', color: '#3b82f6' },
      { title: '分配记录', metricKey: 'allocationRecordCount', icon: 'Connection', color: '#10b981' },
      { title: '需求池', metricKey: 'demandPoolCount', icon: 'Document', color: '#f59e0b' },
      { title: '系统用户', metricKey: 'systemUserCount', icon: 'User', color: '#6366f1' }
    ],
    actions: [
      { label: '培养计划', path: '/plan/list', type: 'primary', icon: 'Calendar' },
      { label: '分配管理', path: '/allocation/list', icon: 'Connection' },
      { label: '用户管理', path: '/system/user', icon: 'Setting' }
    ]
  },
  ADMIN: {
    role: 'ADMIN',
    welcomeText: '系统管理员控制台',
    description: '监控全局、维护用户',
    color: '#f97316',
    icon: 'Setting',
    stats: [
      {
        title: '可用服务',
        metricKey: 'serviceAvailability',
        valueFormatter: 'percent',
        fallbackValue: '100%',
        icon: 'Setting',
        color: '#f97316'
      },
      { title: '活跃用户', metricKey: 'activeUserCount', icon: 'User', color: '#3b82f6' },
      { title: '待办任务', metricKey: 'todoCount', icon: 'Document', color: '#f59e0b' },
      { title: '通知', metricKey: 'notificationCount', icon: 'Bell', color: '#10b981' }
    ],
    actions: [
      { label: '用户管理', path: '/system/user', type: 'primary', icon: 'Setting' }
    ]
  }
}

// 中文注释：
// getRoleDashboardConfig(role)
// 作用：根据用户角色获取静态展示配置
// 参数：
//  - role: UserRole
// 返回：RoleDashboardConfig
// 示例：
//  const cfg = getRoleDashboardConfig('SCHOOL')
export function getRoleDashboardConfig(role: UserRole): RoleDashboardConfig {
  return roleConfigMap[role] || roleConfigMap.ADMIN
}

function readCache<T>(store: Map<UserRole, CacheRecord<T>>, role: UserRole) {
  const cached = store.get(role)
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value
  }
  return null
}

function writeCache<T>(store: Map<UserRole, CacheRecord<T>>, role: UserRole, value: T) {
  store.set(role, {
    value,
    expiresAt: Date.now() + CACHE_TTL
  })
}

function normalizeOverview(payload?: DashboardOverviewResponse): DashboardOverviewMetrics {
  if (!payload) return { ...DEFAULT_METRICS }
  const metrics: DashboardOverviewMetrics = {
    ...DEFAULT_METRICS,
    ...(payload.metrics || {})
  }
  Object.entries(payload).forEach(([key, value]) => {
    if (typeof value === 'number') {
      metrics[key] = value
    }
  })
  return metrics
}

// 中文注释：
// fetchDashboardOverview(role, force)
// 作用：请求仪表盘统计数据并带有5分钟缓存
// 参数：
//  - role: UserRole
//  - force: boolean（可选，true时忽略缓存）
// 返回：Promise<DashboardOverviewMetrics>
export async function fetchDashboardOverview(role: UserRole, force = false) {
  if (!force) {
    const cached = readCache(overviewCache, role)
    if (cached) return cached
  }
  try {
    const { data } = await request<DashboardOverviewResponse>({
      url: '/analytics/dashboard',
      method: 'get',
      params: { role }
    })
    const metrics = normalizeOverview(data)
    writeCache(overviewCache, role, metrics)
    return metrics
  } catch (error) {
    console.warn('获取仪表盘统计失败，使用缓存/默认值', error)
    return readCache(overviewCache, role) || { ...DEFAULT_METRICS }
  }
}

// 中文注释：
// fetchRecentActivities(role, force)
// 作用：获取最近动态列表，失败时退回缓存或空数组
// 参数：
//  - role: UserRole
//  - force: boolean（可选）
// 返回：Promise<ActivityItem[]>
export async function fetchRecentActivities(role: UserRole, force = false): Promise<ActivityItem[]> {
  if (!force) {
    const cached = readCache(activityCache, role)
    if (cached) return cached
  }
  try {
    const { data } = await request<ActivityItem[]>({
      url: '/analytics/dashboard/activities',
      method: 'get',
      params: { role }
    })
    writeCache(activityCache, role, data)
    return data
  } catch (error) {
    console.warn('获取最近动态失败，使用缓存/默认值', error)
    return readCache(activityCache, role) || []
  }
}
