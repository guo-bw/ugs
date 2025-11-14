<!--
/**
 * 文件：src/features/auth/pages/LoginPage.vue
 * 模块：认证页面
 * 作用：汇聚登录UI并承载跳转逻辑
 * 数据来源：[真实 API]
 * 依赖：LoginPanel组件、vue-router
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="login-page">
    <LoginPanel @success="handleSuccess" />
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import LoginPanel from '@/features/auth/components/LoginPanel.vue'

const router = useRouter()

// 中文注释：
// handleSuccess()
// 作用：登录成功后跳转到工作台
// 约束：
//  - 需保持与路由常量一致
// 参数：
//  - 无
// 返回：Promise<void>
// 示例：
//  handleSuccess()
const handleSuccess = () => {
  router.push('/dashboard')
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #3b82f6, #9333ea);
}
</style>
