/**
 * 文件：src/app/router/index.ts
 * 模块：路由实例
 * 作用：组合公共与受保护路由并实现鉴权守卫
 * 数据来源：[临时硬编码] 路由配置来自config/routes.config.ts
 * 依赖：vue-router、userStore
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { createRouter, createWebHistory, type RouteLocationNormalized } from 'vue-router'
import { publicRoutes, protectedRoutes } from '@/config/routes.config'
import { useUserStore } from '@/shared/stores/userStore'
import type { UserRole } from '@/shared/types/user.types'

const router = createRouter({
  history: createWebHistory(),
  routes: [...publicRoutes, ...protectedRoutes]
})

// 中文注释：
// hasRoleAccess(roles, userRole)
// 作用：校验当前用户是否命中路由角色白名单
// 约束：
//  - roles为空或未配置时默认放行
// 参数：
//  - roles: UserRole[] | undefined
//  - userRole: UserRole | undefined
// 返回：boolean
// 示例：
//  hasRoleAccess(['ADMIN'], 'SCHOOL')
function hasRoleAccess(roles?: UserRole[], userRole?: UserRole | null): boolean {
  if (!roles || roles.length === 0) return true
  if (!userRole) return false
  if (userRole === 'ADMIN') return true
  return roles.includes(userRole)
}

// 中文注释：
// beforeEachGuard(to, from, next)
// 作用：统一处理登录重定向与权限校验
// 约束：
//  - 必须在router实例创建后立即注册
// 参数：
//  - to: RouteLocationNormalized
//  - from: RouteLocationNormalized
//  - next: 导航回调
// 返回：void
// 示例：
//  router.beforeEach(beforeEachGuard)
router.beforeEach((to: RouteLocationNormalized, _from, next) => {
  const userStore = useUserStore()

  if (to.meta?.requiresAuth === false) {
    if (to.path === '/login' && userStore.isLoggedIn) {
      next('/dashboard')
      return
    }
    next()
    return
  }

  if (!userStore.isLoggedIn) {
    next('/login')
    return
  }

  if (!hasRoleAccess(to.meta?.roles as UserRole[] | undefined, userStore.user?.userType)) {
    next('/dashboard')
    return
  }

  next()
})

export default router
