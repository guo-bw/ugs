<!--
/**
 * 文件：src/features/dashboard/pages/DashboardPage.vue
 * 模块：工作台页面
 * 作用：组合角色Banner、统计卡、快捷操作与动态
 * 数据来源：[混合模式] roleConfig + /analytics/dashboard
 * 依赖：dashboard组件
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="dashboard-page">
    <RoleBanner :config="config" />
    <div class="section" v-loading="loadingOverview">
      <StatsGrid :stats="statCards" />
    </div>
    <QuickActions class="section" :actions="config.actions" />
    <ActivityTimeline
      class="section"
      :items="activities"
      :loading="loadingActivities"
      @refresh="() => loadActivities(true)"
    />
  </div>
</template>

<script setup lang="ts">
import RoleBanner from '@/features/dashboard/components/RoleBanner.vue'
import StatsGrid from '@/features/dashboard/components/StatsGrid.vue'
import QuickActions from '@/features/dashboard/components/QuickActions.vue'
import ActivityTimeline from '@/features/dashboard/components/ActivityTimeline.vue'
import { useDashboard } from '@/features/dashboard/hooks/useDashboard'

const { config, statCards, activities, loadingActivities, loadingOverview, loadActivities } = useDashboard()
</script>

<style scoped>
.dashboard-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section {
  margin-top: 10px;
}
</style>
