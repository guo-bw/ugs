/**
 * 文件：src/shared/hooks/usePageTitle.ts
 * 模块：通用Hook
 * 作用：根据路由元信息动态更新浏览器标题
 * 数据来源：[临时硬编码] 标题前缀取自常量UGS_TITLE
 * 依赖：vue-router useRoute
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { watchEffect } from 'vue'
import { useRoute } from 'vue-router'

const UGS_TITLE = 'UGS教师人才流转系统'

// 中文注释：
// usePageTitle()
// 作用：监听当前路由变化并刷新document.title
// 约束：
//  - 需要在组件setup中调用
//  - 浏览器环境必须允许修改document.title
// 参数：
//  - 无
// 返回：void
// 示例：
//  usePageTitle()
export function usePageTitle(): void {
  const route = useRoute()
  watchEffect(() => {
    const pageTitle = route.meta?.title as string | undefined
    document.title = pageTitle ? `${pageTitle} - ${UGS_TITLE}` : UGS_TITLE
  })
}
