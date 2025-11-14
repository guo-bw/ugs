/**
 * 文件：src/config/navigation.config.ts
 * 模块：导航配置
 * 作用：集中管理侧边栏菜单结构并提供角色过滤工具
 * 数据来源：[临时硬编码] 依据业务角色权限矩阵，后续可改为后端下发
 * 依赖：UserRole、MenuItem类型
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import type { MenuItem, UserRole } from '@/shared/types/user.types'

export const menuConfig: MenuItem[] = [
  {
    path: '/dashboard',
    name: 'Dashboard',
    icon: 'House',
    title: '工作台',
    roles: ['SCHOOL', 'UNIVERSITY', 'TOWNSHIP', 'COUNTY', 'CITY', 'PROVINCE', 'ADMIN']
  },
  {
    path: '/demand',
    name: 'Demand',
    icon: 'Document',
    title: '需求管理',
    roles: ['SCHOOL', 'TOWNSHIP', 'COUNTY', 'CITY', 'PROVINCE', 'ADMIN'],
    children: [
      {
        path: '/demand/list',
        name: 'DemandList',
        title: '需求列表',
        roles: ['SCHOOL', 'TOWNSHIP', 'COUNTY', 'CITY', 'PROVINCE', 'ADMIN']
      },
      {
        path: '/demand/submit',
        name: 'DemandSubmit',
        title: '提交需求',
        roles: ['SCHOOL', 'ADMIN']
      }
    ]
  },
  {
    path: '/plan',
    name: 'Plan',
    icon: 'Calendar',
    title: '培养计划',
    roles: ['UNIVERSITY', 'PROVINCE', 'ADMIN'],
    children: [
      {
        path: '/plan/list',
        name: 'PlanList',
        title: '计划列表',
        roles: ['UNIVERSITY', 'PROVINCE', 'ADMIN']
      }
    ]
  },
  {
    path: '/student',
    name: 'Student',
    icon: 'User',
    title: '学生管理',
    roles: ['UNIVERSITY', 'ADMIN'],
    children: [
      {
        path: '/student/list',
        name: 'StudentList',
        title: '学生列表',
        roles: ['UNIVERSITY', 'ADMIN']
      }
    ]
  },
  {
    path: '/allocation',
    name: 'Allocation',
    icon: 'Connection',
    title: '分配管理',
    roles: ['SCHOOL', 'UNIVERSITY', 'PROVINCE', 'ADMIN'],
    children: [
      {
        path: '/allocation/list',
        name: 'AllocationList',
        title: '分配列表',
        roles: ['SCHOOL', 'UNIVERSITY', 'PROVINCE', 'ADMIN']
      }
    ]
  },
  {
    path: '/onboarding',
    name: 'Onboarding',
    icon: 'Checked',
    title: '报到管理',
    roles: ['SCHOOL', 'ADMIN'],
    children: [
      {
        path: '/onboarding/list',
        name: 'OnboardingList',
        title: '报到列表',
        roles: ['SCHOOL', 'ADMIN']
      }
    ]
  },
  {
    path: '/analytics',
    name: 'Analytics',
    icon: 'DataAnalysis',
    title: '数据分析',
    roles: ['TOWNSHIP', 'COUNTY', 'CITY', 'PROVINCE', 'ADMIN'],
    children: [
      {
        path: '/analytics/dashboard',
        name: 'AnalyticsDashboard',
        title: '数据大屏',
        roles: ['TOWNSHIP', 'COUNTY', 'CITY', 'PROVINCE', 'ADMIN']
      },
      {
        path: '/analytics/demand',
        name: 'AnalyticsDemand',
        title: '需求统计',
        roles: ['TOWNSHIP', 'COUNTY', 'CITY', 'PROVINCE', 'ADMIN']
      }
    ]
  },
  {
    path: '/system',
    name: 'System',
    icon: 'Setting',
    title: '系统管理',
    roles: ['PROVINCE', 'ADMIN'],
    children: [
      {
        path: '/system/user',
        name: 'SystemUser',
        title: '用户管理',
        roles: ['PROVINCE', 'ADMIN']
      }
    ]
  }
]

// 中文注释：
// filterMenuByRole(menus, role)
// 作用：根据用户角色过滤菜单项，返回允许展示的树
// 约束：
//  - menus需为menuConfig或其子集
// 参数：
//  - menus: MenuItem[]（必填）
//  - role: UserRole（必填）
// 返回：MenuItem[]
// 示例：
//  filterMenuByRole(menuConfig, 'SCHOOL')
export function filterMenuByRole(menus: MenuItem[], role: UserRole): MenuItem[] {
  return menus
    .filter((menu) => menu.roles.includes(role))
    .map((menu) => ({
      ...menu,
      children: menu.children ? filterMenuByRole(menu.children, role) : undefined
    }))
}

// 中文注释：
// flattenMenus(menus)
// 作用：展开菜单树，便于根据path查找标题
// 约束：
//  - 菜单层级不宜过深（建议<=3层）
// 参数：
//  - menus: MenuItem[]（必填）
// 返回：MenuItem[] 扁平数组
// 示例：
//  flattenMenus(menuConfig)
export function flattenMenus(menus: MenuItem[]): MenuItem[] {
  const result: MenuItem[] = []
  const loop = (items: MenuItem[]) => {
    items.forEach((item) => {
      result.push(item)
      if (item.children) loop(item.children)
    })
  }
  loop(menus)
  return result
}
