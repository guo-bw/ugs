/**
 * 文件：env.d.ts
 * 模块：类型声明
 * 作用：补充Vite/TS对.vue与环境变量的类型推断
 * 数据来源：[临时硬编码] 依赖Vite默认类型定义
 * 依赖：vite/client 类型声明
 * @created 2025-11-14
 * @modified 2025-11-14
 */
/// <reference types="vite/client" />

declare module '*.vue' {
  import { DefineComponent } from 'vue'
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const component: DefineComponent<{}, {}, any>
  export default component
}
