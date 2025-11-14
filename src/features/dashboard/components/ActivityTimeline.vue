<!--
/**
 * 文件：src/features/dashboard/components/ActivityTimeline.vue
 * 模块：工作台组件
 * 作用：渲染最近动态时间线
 * 数据来源：[混合模式] 本地mock + 后端计划接口
 * 依赖：Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <el-card>
    <template #header>
      <div class="timeline__header">
        <span>最近动态</span>
        <el-button link type="primary" @click="$emit('refresh')">刷新</el-button>
      </div>
    </template>
    <el-skeleton :loading="loading" animated :count="2">
      <template #default>
        <el-timeline v-if="items.length">
          <el-timeline-item v-for="item in items" :key="item.time" :timestamp="item.time">
            {{ item.content }}
          </el-timeline-item>
        </el-timeline>
        <el-empty v-else description="暂无动态" />
      </template>
    </el-skeleton>
  </el-card>
</template>

<script setup lang="ts">
import type { ActivityItem } from '@/features/dashboard/types/dashboard.types'

defineProps<{ items: ActivityItem[]; loading: boolean }>()
defineEmits<{ (e: 'refresh'): void }>()
</script>

<style scoped>
.timeline__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
