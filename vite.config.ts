/**
 * 文件：vite.config.ts
 * 模块：构建配置
 * 作用：定义Vite构建、开发服务器与路径别名，保障前端特性模块低耦合运行
 * 数据来源：[临时硬编码] 配置值来源项目需求，后续可由环境变量覆盖
 * 依赖：Vite 5、@vitejs/plugin-vue、Node.js path
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  server: {
    port: 3100,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
})
