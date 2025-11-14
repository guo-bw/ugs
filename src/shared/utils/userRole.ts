/**
 * 文件：src/shared/utils/userRole.ts
 * 模块：角色工具
 * 作用：提供角色与中文名称映射
 * 数据来源：[临时硬编码] 基于角色说明文档
 * 依赖：UserRole类型
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import type { UserRole } from '@/shared/types/user.types'

const ROLE_NAME_MAP: Record<UserRole, string> = {
  SCHOOL: '学校管理员',
  UNIVERSITY: '高校管理员',
  TOWNSHIP: '乡镇教育专干',
  COUNTY: '县级教育局',
  CITY: '市级教育局',
  PROVINCE: '省级教育厅',
  ADMIN: '系统管理员'
}

// 中文注释：
// getRoleLabel(role)
// 作用：返回角色对应的可读中文名称
// 约束：
//  - 未传入role时返回'访客'
// 参数：
//  - role: UserRole | undefined
// 返回：string
// 示例：
//  getRoleLabel('SCHOOL')
export function getRoleLabel(role?: UserRole | null): string {
  if (!role) return '访客'
  return ROLE_NAME_MAP[role]
}
