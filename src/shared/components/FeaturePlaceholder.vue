<!--
/**
 * 文件：src/shared/components/FeaturePlaceholder.vue
 * 模块：共有组件
 * 作用：展示功能建设中占位提示
 * 数据来源：[临时硬编码]
 * 依赖：Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <el-result icon="info" :title="title" :sub-title="description">
    <template #extra>
      <slot name="extra">
        <el-button type="primary" @click="$router.push('/dashboard')">返回工作台</el-button>
      </slot>
    </template>
  </el-result>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ title?: string; description?: string }>(), {
  title: '功能建设中',
  description: '需求已纳入规划，敬请期待'
})
</script>
