/**
 * 文件：src/config/routes.config.ts
 * 模块：路由配置
 * 作用：集中式描述公共路由与受保护路由，提供元信息供守卫使用
 * 数据来源：[临时硬编码] 基于业务菜单映射
 * 依赖：vue-router、UserRole类型
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import type { RouteRecordRaw } from 'vue-router'
import type { UserRole } from '@/shared/types/user.types'

export type ProtectedRouteMeta = {
  title: string
  roles?: UserRole[]
  requiresAuth?: boolean
}

export const publicRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/features/auth/pages/LoginPage.vue'),
    meta: {
      title: '登录',
      requiresAuth: false
    } satisfies ProtectedRouteMeta
  }
]

export const protectedRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/AppShell.vue'),
    redirect: '/dashboard',
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/features/dashboard/pages/DashboardPage.vue'),
        meta: {
          title: '工作台',
          roles: ['SCHOOL', 'UNIVERSITY', 'TOWNSHIP', 'COUNTY', 'CITY', 'PROVINCE', 'ADMIN'],
          requiresAuth: true
        } satisfies ProtectedRouteMeta
      },
      {
        path: 'demand/list',
        name: 'DemandList',
        component: () => import('@/features/demand/pages/DemandListPage.vue'),
        meta: {
          title: '需求列表',
          roles: ['SCHOOL', 'TOWNSHIP', 'COUNTY', 'CITY', 'PROVINCE', 'ADMIN'],
          requiresAuth: true
        } satisfies ProtectedRouteMeta
      },
      {
        path: 'demand/submit',
        name: 'DemandSubmit',
        component: () => import('@/features/demand/pages/DemandSubmitPage.vue'),
        meta: {
          title: '提交需求',
          roles: ['SCHOOL', 'ADMIN'],
          requiresAuth: true
        } satisfies ProtectedRouteMeta
      },
      {
        path: 'demand/detail/:id',
        name: 'DemandDetail',
        component: () => import('@/features/demand/pages/DemandDetailPage.vue'),
        meta: {
          title: '需求详情',
          roles: ['SCHOOL', 'TOWNSHIP', 'COUNTY', 'CITY', 'PROVINCE', 'ADMIN'],
          requiresAuth: true
        } satisfies ProtectedRouteMeta
      },
      {
        path: 'plan/list',
        name: 'PlanList',
        component: () => import('@/features/plan/pages/PlanListPage.vue'),
        meta: {
          title: '培养计划',
          roles: ['UNIVERSITY', 'PROVINCE', 'ADMIN'],
          requiresAuth: true
        } satisfies ProtectedRouteMeta
      },
      {
        path: 'student/list',
        name: 'StudentList',
        component: () => import('@/features/student/pages/StudentListPage.vue'),
        meta: {
          title: '学生管理',
          roles: ['UNIVERSITY', 'ADMIN'],
          requiresAuth: true
        } satisfies ProtectedRouteMeta
      },
      {
        path: 'allocation/list',
        name: 'AllocationList',
        component: () => import('@/features/allocation/pages/AllocationListPage.vue'),
        meta: {
          title: '分配管理',
          roles: ['SCHOOL', 'UNIVERSITY', 'PROVINCE', 'ADMIN'],
          requiresAuth: true
        } satisfies ProtectedRouteMeta
      },
      {
        path: 'onboarding/list',
        name: 'OnboardingList',
        component: () => import('@/features/onboarding/pages/OnboardingListPage.vue'),
        meta: {
          title: '报到管理',
          roles: ['SCHOOL', 'ADMIN'],
          requiresAuth: true
        } satisfies ProtectedRouteMeta
      },
      {
        path: 'analytics/dashboard',
        name: 'AnalyticsDashboard',
        component: () => import('@/features/analytics/pages/AnalyticsDashboardPage.vue'),
        meta: {
          title: '数据大屏',
          roles: ['TOWNSHIP', 'COUNTY', 'CITY', 'PROVINCE', 'ADMIN'],
          requiresAuth: true
        } satisfies ProtectedRouteMeta
      },
      {
        path: 'analytics/demand',
        name: 'AnalyticsDemand',
        component: () => import('@/features/analytics/pages/AnalyticsDemandPage.vue'),
        meta: {
          title: '需求统计',
          roles: ['TOWNSHIP', 'COUNTY', 'CITY', 'PROVINCE', 'ADMIN'],
          requiresAuth: true
        } satisfies ProtectedRouteMeta
      },
      {
        path: 'system/user',
        name: 'SystemUser',
        component: () => import('@/features/system/pages/UserManagementPage.vue'),
        meta: {
          title: '用户管理',
          roles: ['PROVINCE', 'ADMIN'],
          requiresAuth: true
        } satisfies ProtectedRouteMeta
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/shared/components/NotFoundPage.vue'),
    meta: { title: '未找到页面', requiresAuth: false }
  }
]
