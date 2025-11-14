<!--
/**
 * 文件：src/features/demand/pages/DemandListPage.vue
 * 模块：需求列表
 * 作用：组合筛选、表格、审批弹窗，提供最小耦合的需求管理体验
 * 数据来源：[真实 API]
 * 依赖：useDemandList、Element Plus、Pinia
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="demand-page">
    <el-card>
      <template #header>
        <div class="page-header">
          <span class="page-title">需求列表</span>
          <el-button v-if="canSubmit" type="primary" :icon="Plus" @click="router.push('/demand/submit')">
            提交需求
          </el-button>
        </div>
      </template>
      <DemandFilters :filters="filters" @search="handleSearch" @reset="handleReset" />
      <DemandTable
        :rows="list"
        :loading="loading"
        :total="total"
        :current="filters.current"
        :page-size="filters.size"
        :can-approve="canApprove"
        :can-withdraw="canWithdraw"
        @page-change="(page) => { filters.current = page; loadList() }"
        @size-change="(size) => { filters.size = size; loadList() }"
        @approve="openApproveDialog"
        @withdraw="handleWithdraw"
        @view="viewDetail"
      />
    </el-card>
    <DemandApproveDialog v-model:visible="approveDialogVisible" :form="approveForm" @submit="submitApprove" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { Plus } from '@element-plus/icons-vue'
import DemandFilters from '@/features/demand/components/DemandFilters.vue'
import DemandTable from '@/features/demand/components/DemandTable.vue'
import DemandApproveDialog from '@/features/demand/components/DemandApproveDialog.vue'
import { useDemandList } from '@/features/demand/hooks/useDemandList'
import { useUserStore } from '@/shared/stores/userStore'
import type { DemandEntity } from '@/features/demand/types/demand.types'

const router = useRouter()
const userStore = useUserStore()
const {
  filters,
  list,
  total,
  loading,
  approveDialogVisible,
  approveForm,
  loadList,
  handleSearch,
  handleReset,
  openApproveDialog,
  submitApprove,
  handleWithdraw
} = useDemandList()

loadList()

const canSubmit = computed(() => ['SCHOOL', 'ADMIN'].includes(userStore.user?.userType || ''))
const canApprove = computed(() => ['ADMIN', 'TOWNSHIP', 'COUNTY', 'CITY', 'PROVINCE'].includes(userStore.user?.userType || ''))
const canWithdraw = computed(() => ['SCHOOL', 'ADMIN'].includes(userStore.user?.userType || ''))

// 中文注释：
// viewDetail(row)
// 作用：跳转至需求详情页
// 约束：
//  - 依赖路由中已配置 detail 页面
// 参数：
//  - row: DemandEntity
// 返回：void
// 示例：
//  viewDetail(row)
const viewDetail = (row: DemandEntity) => {
  router.push(`/demand/detail/${row.id}`)
}
</script>

<style scoped>
.demand-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
