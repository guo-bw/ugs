<!--
/**
 * 文件：src/features/analytics/pages/AnalyticsDashboardPage.vue
 * 模块：数据大屏
 * 作用：展示核心指标及多维统计表格
 * 数据来源：[真实 API] /analytics/dashboard 等
 * 依赖：useAnalyticsDashboard、Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="analytics-dashboard" v-loading="loading">
    <div class="dashboard-header">
      <h2>UGS 系统数据大屏</h2>
      <el-button type="primary" :icon="Refresh" @click="loadAll">刷新</el-button>
    </div>
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6" v-for="metric in metricCards" :key="metric.label">
        <el-card class="metric-card" shadow="hover">
          <div class="metric-content">
            <div class="metric-icon" :style="{ background: metric.bg }">
              <el-icon :size="36" :color="metric.color">
                <component :is="metric.icon" />
              </el-icon>
            </div>
            <div class="metric-text">
              <div class="metric-label">{{ metric.label }}</div>
              <div class="metric-value">{{ metric.value }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="chart-row">
      <el-col :span="12">
        <el-card>
          <BaseEChart :options="demandSubjectOption" height="360px" />
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <BaseEChart :options="trainingTaskOption" height="360px" />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="chart-row">
      <el-col :span="12">
        <el-card>
          <BaseEChart :options="allocationStatusOption" height="360px" />
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <template #header>操作提示</template>
          <p>当前年份：{{ dashboardStats.currentYear }}</p>
          <p>成功率：{{ allocationStats.successRate }}%</p>
          <p>本页面展示来自多个 API 的聚合数据，若出现空表请确认后端是否返回数据。</p>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { Refresh, Document, User, Connection, DataAnalysis } from '@element-plus/icons-vue'
import { useAnalyticsDashboard } from '@/features/analytics/hooks/useAnalyticsDashboard'
import { buildPieOption, buildStackedBarOption } from '@/features/analytics/utils/chartOptions'
import BaseEChart from '@/shared/components/BaseEChart.vue'

const {
  loading,
  dashboardStats,
  trainingStats,
  allocationStats,
  demandBySubject,
  tasksByUniversity,
  allocationByStatus,
  loadAll
} = useAnalyticsDashboard()

const metricCards = computed(() => [
  { label: '总需求', value: dashboardStats.totalDemand, icon: Document, color: '#1890ff', bg: '#e6f7ff' },
  { label: '毕业学生', value: trainingStats.graduatedCount, icon: User, color: '#0ea5e9', bg: '#f0f9ff' },
  { label: '总分配', value: allocationStats.totalAllocations, icon: Connection, color: '#10b981', bg: '#f0fdf4' },
  { label: '成功率', value: `${allocationStats.successRate || 0}%`, icon: DataAnalysis, color: '#f97316', bg: '#fff7ed' }
])

const statusLabel = (status: string) => {
  const map: Record<string, string> = {
    CONFIRMED: '已确认',
    PENDING: '待确认',
    CANCELLED: '已取消'
  }
  return map[status] || status
}

const statusTag = (status: string) => {
  if (status === 'CONFIRMED') return 'success'
  if (status === 'PENDING') return 'warning'
  if (status === 'CANCELLED') return 'danger'
  return 'info'
}

const demandSubjectOption = computed(() =>
  buildPieOption({
    title: '需求学科分布',
    data: demandBySubject.value.map(item => ({ name: item.subject, value: item.count })),
    colors: ['#1d4ed8', '#0ea5e9', '#10b981', '#f97316', '#8b5cf6']
  })
)

const trainingTaskOption = computed(() =>
  buildStackedBarOption({
    title: '培养任务分布',
    categories: tasksByUniversity.value.map(item => item.university),
    series: [
      {
        name: '分配数',
        data: tasksByUniversity.value.map(item => item.assigned),
        color: '#2563eb'
      },
      {
        name: '完成数',
        data: tasksByUniversity.value.map(item => item.completed),
        color: '#22c55e'
      }
    ]
  })
)

const allocationStatusOption = computed(() =>
  buildPieOption({
    title: '分配状态分布',
    donut: true,
    data: allocationByStatus.value.map(item => ({
      name: statusLabel(item.status),
      value: item.count
    })),
    colors: ['#22c55e', '#f59e0b', '#ef4444']
  })
)

onMounted(loadAll)
</script>

<style scoped>
.analytics-dashboard {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.metric-card {
  height: 120px;
}

.metric-content {
  display: flex;
  align-items: center;
  gap: 14px;
}

.metric-icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.metric-label {
  color: var(--ugs-subtext);
}

.metric-value {
  font-size: 24px;
  font-weight: 700;
}

.chart-row {
  margin-top: 10px;
}
</style>
