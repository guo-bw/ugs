<!--
/**
 * 文件：src/shared/components/NotFoundPage.vue
 * 模块：共有组件
 * 作用：呈现404空状态
 * 数据来源：[临时硬编码] 文案可配置
 * 依赖：Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="not-found">
    <el-empty description="抱歉，页面走丢了">
      <el-button type="primary" @click="$router.push('/dashboard')">返回首页</el-button>
    </el-empty>
  </div>
</template>

<script setup lang="ts">
// 无附加逻辑
</script>

<style scoped>
.not-found {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
