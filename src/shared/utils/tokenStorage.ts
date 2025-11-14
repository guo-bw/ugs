/**
 * 文件：src/shared/utils/tokenStorage.ts
 * 模块：认证工具
 * 作用：封装Token与用户信息在localStorage中的读写逻辑
 * 数据来源：[临时硬编码] 使用浏览器localStorage，待替换为更安全方案
 * 依赖：浏览器localStorage、UserInfo类型
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import type { UserInfo } from '@/shared/types/user.types'

const TOKEN_KEY = 'ugs-token'
const USER_KEY = 'ugs-user'

// 中文注释：
// getToken()
// 作用：获取当前缓存的访问Token字符串
// 约束：
//  - 必须运行在支持localStorage的浏览器环境
//  - 若localStorage不可访问则返回null
// 参数：
//  - 无
// 返回：string | null；存在时返回Token，不存在返回null
// 示例：
//  const token = getToken()
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

// 中文注释：
// persistToken(token)
// 作用：写入或更新访问Token
// 约束：
//  - token必须为非空字符串
//  - 写入失败需要由调用方捕捉异常
// 参数：
//  - token: string（必填，后端返回的Bearer Token）
// 返回：void；写入成功无返回
// 示例：
//  persistToken('abc.def')
export function persistToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

// 中文注释：
// clearToken()
// 作用：移除本地缓存的Token
// 约束：
//  - 操作不可逆，执行后需要重新登录
// 参数：
//  - 无
// 返回：void
// 示例：
//  clearToken()
export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}

// 中文注释：
// getCachedUser()
// 作用：读取本地缓存的用户信息
// 约束：
//  - JSON解析异常时返回null并在控制台警告
// 参数：
//  - 无
// 返回：UserInfo | null
// 示例：
//  const user = getCachedUser()
export function getCachedUser(): UserInfo | null {
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as UserInfo
  } catch (error) {
    console.warn('解析本地用户信息失败', error)
    return null
  }
}

// 中文注释：
// persistUser(user)
// 作用：序列化并缓存最新的用户信息
// 约束：
//  - user需为后端返回的完整对象
// 参数：
//  - user: UserInfo（必填）
// 返回：void
// 示例：
//  persistUser(userInfo)
export function persistUser(user: UserInfo): void {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

// 中文注释：
// clearUser()
// 作用：删除本地保存的用户信息
// 约束：
//  - 需要与clearToken联合调用以彻底退出
// 参数：
//  - 无
// 返回：void
// 示例：
//  clearUser()
export function clearUser(): void {
  localStorage.removeItem(USER_KEY)
}
