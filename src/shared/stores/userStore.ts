/**
 * 文件：src/shared/stores/userStore.ts
 * 模块：全局状态
 * 作用：集中管理当前登录用户与认证状态
 * 数据来源：[真实 API] 依赖 /auth/login 与 /auth/userInfo
 * 依赖：Pinia、tokenStorage工具
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { UserInfo } from '@/shared/types/user.types'
import {
  getToken,
  persistToken,
  clearToken,
  getCachedUser,
  persistUser,
  clearUser
} from '@/shared/utils/tokenStorage'

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(getToken())
  const user = ref<UserInfo | null>(getCachedUser())

  // 中文注释：
  // setAuth(payload)
  // 作用：写入最新token与用户信息，并同步到localStorage
  // 约束：
  //  - payload.user需为完整对象
  //  - 需在登录或刷新token成功后调用
  // 参数：
  //  - payload: { token: string; user: UserInfo }（必填）
  // 返回：void
  // 示例：
  //  setAuth({ token, user })
  const setAuth = (payload: { token: string; user: UserInfo }) => {
    token.value = payload.token
    user.value = payload.user
    persistToken(payload.token)
    persistUser(payload.user)
  }

  // 中文注释：
  // forceLogout()
  // 作用：清空本地认证信息并回退到未登录状态
  // 约束：
  //  - 会移除token与用户缓存
  // 参数：
  //  - 无
  // 返回：void
  // 示例：
  //  forceLogout()
  const forceLogout = () => {
    token.value = null
    user.value = null
    clearToken()
    clearUser()
  }

  // 中文注释：
  // updateUser(info)
  // 作用：更新内存与缓存中的用户资料（不影响token）
  // 约束：
  //  - info需包含最新userType等字段
  // 参数：
  //  - info: UserInfo（必填）
  // 返回：void
  // 示例：
  //  updateUser(freshUser)
  const updateUser = (info: UserInfo) => {
    user.value = info
    persistUser(info)
  }

  const isLoggedIn = computed(() => Boolean(token.value))
  const userRole = computed(() => user.value?.userType)

  return {
    token,
    user,
    isLoggedIn,
    userRole,
    setAuth,
    forceLogout,
    updateUser
  }
})
