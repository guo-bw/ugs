<!--
/**
 * 文件：src/features/analytics/pages/AnalyticsDemandPage.vue
 * 模块：需求统计
 * 作用：按年度展示多维度需求数据
 * 数据来源：[真实 API] /analytics/demand/*
 * 依赖：useDemandAnalytics、Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="demand-analytics" v-loading="loading">
    <el-card class="filter-card">
      <div class="filter-bar">
        <el-date-picker v-model="selectedYearRef" type="year" value-format="YYYY" placeholder="选择年度" />
        <el-button type="primary" :icon="Refresh" @click="loadAll">刷新</el-button>
      </div>
    </el-card>

    <el-row :gutter="20" class="stats-row">
      <el-col :span="6" v-for="card in statCards" :key="card.label">
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-label">{{ card.label }}</div>
            <div class="stat-value" :style="{ color: card.color }">{{ card.value }}</div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="chart-row">
      <el-col :span="12">
        <el-card>
          <BaseEChart :options="subjectOption" height="340px" />
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <BaseEChart :options="regionOption" height="340px" />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="chart-row">
      <el-col :span="12">
        <el-card>
          <BaseEChart :options="urgencyOption" height="360px" />
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <BaseEChart :options="statusOption" height="360px" />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { Refresh } from '@element-plus/icons-vue'
import { useDemandAnalytics } from '@/features/analytics/hooks/useDemandAnalytics'
import { buildBarOption, buildPieOption } from '@/features/analytics/utils/chartOptions'
import BaseEChart from '@/shared/components/BaseEChart.vue'

const {
  loading,
  selectedYear: selectedYearRef,
  statistics,
  statusCards,
  subjectStats,
  regionStats,
  urgencyStats,
  flowStatusStats,
  loadAll
} = useDemandAnalytics()

const statCards = computed(() => [
  { label: '总需求', value: statistics.total, color: '#2563eb' },
  { label: '已批准', value: statusCards.approved, color: '#22c55e' },
  { label: '审核中', value: statusCards.pending, color: '#f59e0b' },
  { label: '草稿', value: statusCards.draft, color: '#6b7280' }
])

const urgencyLabel = (level: string) => {
  const map: Record<string, string> = { URGENT: '紧急', HIGH: '较急', NORMAL: '一般' }
  return map[level] || level
}

const statusLabel = (status: string) => {
  const map: Record<string, string> = {
    APPROVED: '已批准',
    PENDING: '审核中',
    REJECTED: '已拒绝',
    DRAFT: '草稿'
  }
  return map[status] || status
}

const subjectOption = computed(() =>
  buildBarOption({
    title: '按学科统计',
    data: subjectStats.value.map(item => ({ name: item.subject, value: item.count })),
    color: '#6366f1'
  })
)

const regionOption = computed(() =>
  buildBarOption({
    title: '按地区统计',
    data: regionStats.value.map(item => ({ name: item.region, value: item.count })),
    color: '#0ea5e9',
    horizontal: true
  })
)

const urgencyOption = computed(() =>
  buildPieOption({
    title: '按紧急程度',
    donut: true,
    data: urgencyStats.value.map(item => ({
      name: urgencyLabel(item.level),
      value: item.count
    })),
    colors: ['#f97316', '#f59e0b', '#22d3ee']
  })
)

const statusOption = computed(() =>
  buildPieOption({
    title: '按审核状态',
    data: flowStatusStats.value.map(item => ({
      name: statusLabel(item.status),
      value: item.count
    })),
    colors: ['#22c55e', '#facc15', '#ef4444', '#94a3b8']
  })
)

onMounted(loadAll)
watch(selectedYearRef, () => {
  loadAll()
})
</script>

<style scoped>
.demand-analytics {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.filter-card {
  margin-bottom: 0;
}

.filter-bar {
  display: flex;
  gap: 16px;
  align-items: center;
}

.stat-card {
  height: 110px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.stat-label {
  color: var(--ugs-subtext);
}

.stat-value {
  font-size: 26px;
  font-weight: 700;
}
</style>
