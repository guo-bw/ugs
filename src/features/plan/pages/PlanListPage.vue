<!--
/**
 * 文件：src/features/plan/pages/PlanListPage.vue
 * 模块：培养计划
 * 作用：展示培养计划列表及对应高校任务
 * 数据来源：[真实 API] /plan/list, /plan/task/list
 * 依赖：usePlanCenter、Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="plan-center">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>培养计划</span>
          <small v-if="!isProvince" class="hint">提示：高校可查看自身相关计划</small>
        </div>
      </template>
      <div class="search-form">
        <el-form :inline="true" :model="planSearch">
          <el-form-item label="计划年度">
            <el-date-picker v-model="planSearch.planYear" type="year" placeholder="选择年度" value-format="YYYY" />
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="planSearch.status" placeholder="全部" clearable>
              <el-option label="草稿" value="DRAFT" />
              <el-option label="已发布" value="PUBLISHED" />
              <el-option label="进行中" value="IN_PROGRESS" />
              <el-option label="已完成" value="COMPLETED" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :icon="Search" @click="handlePlanSearch">查询</el-button>
            <el-button :icon="Refresh" @click="handlePlanReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <el-table :data="plans" border stripe v-loading="planLoading" @row-click="selectPlan">
        <el-table-column prop="planNo" label="计划编号" width="160" />
        <el-table-column prop="planName" label="计划名称" width="200" />
        <el-table-column prop="planYear" label="年度" width="90" />
        <el-table-column prop="subject" label="学科" width="100" />
        <el-table-column prop="totalCount" label="总人数" width="100" />
        <el-table-column prop="allocatedCount" label="已分配" width="100" />
        <el-table-column prop="completedCount" label="已完成" width="100" />
        <el-table-column prop="status" label="状态" width="120">
          <template #default="{ row }">
            <el-tag v-if="row.status === 'DRAFT'" type="info">草稿</el-tag>
            <el-tag v-else-if="row.status === 'PUBLISHED'" type="warning">已发布</el-tag>
            <el-tag v-else-if="row.status === 'IN_PROGRESS'" type="primary">进行中</el-tag>
            <el-tag v-else-if="row.status === 'COMPLETED'" type="success">已完成</el-tag>
            <span v-else>{{ row.status }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120">
          <template #default="{ row }">
            <el-button link type="primary" @click.stop="selectPlan(row)">查看任务</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination
          v-model:current-page="planPagination.current"
          v-model:page-size="planPagination.size"
          :total="planPagination.total"
          layout="total, prev, pager, next"
          @current-change="loadPlans"
          @size-change="(size) => { planPagination.size = size; planPagination.current = 1; loadPlans() }"
        />
      </div>
    </el-card>

    <el-card>
      <template #header>
        <div class="card-header">
          <span>高校培养任务</span>
          <small class="hint">当前选择计划：{{ currentPlanName }}</small>
        </div>
      </template>
      <div class="search-form">
        <el-form :inline="true" :model="taskSearch">
          <el-form-item label="状态">
            <el-select v-model="taskSearch.status" placeholder="全部" clearable>
              <el-option label="已分配" value="ASSIGNED" />
              <el-option label="已确认" value="CONFIRMED" />
              <el-option label="进行中" value="IN_PROGRESS" />
              <el-option label="已完成" value="COMPLETED" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :icon="Search" @click="handleTaskSearch">查询</el-button>
            <el-button :icon="Refresh" @click="handleTaskReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <el-table :data="tasks" border stripe v-loading="taskLoading">
        <el-table-column prop="planNo" label="计划编号" width="160" />
        <el-table-column prop="universityName" label="高校名称" width="180" />
        <el-table-column prop="subject" label="学科" width="100" />
        <el-table-column prop="assignedCount" label="分配人数" width="120" />
        <el-table-column prop="completedCount" label="完成人数" width="120" />
        <el-table-column label="完成进度" width="160">
          <template #default="{ row }">
            <el-progress :percentage="calcProgress(row)" :stroke-width="16" :status="row.status === 'COMPLETED' ? 'success' : undefined" />
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="120">
          <template #default="{ row }">
            <el-tag v-if="row.status === 'ASSIGNED'" type="warning">已分配</el-tag>
            <el-tag v-else-if="row.status === 'CONFIRMED'" type="primary">已确认</el-tag>
            <el-tag v-else-if="row.status === 'IN_PROGRESS'" type="info">进行中</el-tag>
            <el-tag v-else-if="row.status === 'COMPLETED'" type="success">已完成</el-tag>
            <span v-else>{{ row.status }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination
          v-model:current-page="taskPagination.current"
          v-model:page-size="taskPagination.size"
          :total="taskPagination.total"
          layout="total, prev, pager, next"
          @current-change="loadTasks"
          @size-change="(size) => { taskPagination.size = size; taskPagination.current = 1; loadTasks() }"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { Search, Refresh } from '@element-plus/icons-vue'
import { usePlanCenter } from '@/features/plan/hooks/usePlanCenter'
import { useUserStore } from '@/shared/stores/userStore'

const userStore = useUserStore()
const userRole = computed(() => userStore.user?.userType || 'SCHOOL')
const isProvince = computed(() => ['PROVINCE', 'ADMIN'].includes(userRole.value))

const {
  planLoading,
  plans,
  planSearch,
  planPagination,
  currentPlanId,
  loadPlans,
  taskLoading,
  tasks,
  taskSearch,
  taskPagination,
  loadTasks,
  refreshAll
} = usePlanCenter()

const currentPlanName = computed(() => plans.value.find((plan) => plan.id === currentPlanId.value)?.planName || '未选择')

const handlePlanSearch = () => {
  planPagination.current = 1
  loadPlans()
}

const handlePlanReset = () => {
  planSearch.planYear = ''
  planSearch.status = ''
  handlePlanSearch()
}

const handleTaskSearch = () => {
  taskPagination.current = 1
  loadTasks()
}

const handleTaskReset = () => {
  taskSearch.status = ''
  handleTaskSearch()
}

const selectPlan = (plan: { id: number }) => {
  currentPlanId.value = plan.id
}

const calcProgress = (task: { assignedCount: number; completedCount?: number; status?: string }) => {
  if (!task.assignedCount) return 0
  const percent = Math.min(100, Math.round(((task.completedCount || 0) / task.assignedCount) * 100))
  return percent
}

onMounted(() => {
  refreshAll()
})
</script>

<style scoped>
.plan-center {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.hint {
  color: var(--ugs-subtext);
}

.search-form {
  margin-bottom: 16px;
}

.pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
