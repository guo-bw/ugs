<!--
/**
 * 文件：src/features/allocation/pages/AllocationListPage.vue
 * 模块：分配管理
 * 作用：提供分配列表查询、学校确认与详情查看
 * 数据来源：[真实 API] /allocation/*
 * 依赖：useAllocationList、Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="allocation-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>分配管理</span>
        </div>
      </template>
      <div class="search-form">
        <el-form :inline="true" :model="filters">
          <el-form-item label="分配年度">
            <el-date-picker v-model="filters.allocationYear" type="year" placeholder="选择年度" value-format="YYYY" />
          </el-form-item>
          <el-form-item label="最终状态">
            <el-select v-model="filters.finalStatus" placeholder="全部" clearable>
              <el-option label="草稿" value="DRAFT" />
              <el-option label="待确认" value="PENDING" />
              <el-option label="已确认" value="CONFIRMED" />
              <el-option label="已取消" value="CANCELLED" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :icon="Search" @click="handleSearch">查询</el-button>
            <el-button :icon="Refresh" @click="resetFilters">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <el-table :data="records" border stripe v-loading="loading">
        <el-table-column prop="allocationNo" label="分配编号" width="160" />
        <el-table-column prop="studentName" label="学生" width="120" />
        <el-table-column prop="schoolName" label="学校" width="180" />
        <el-table-column prop="subject" label="学科" width="100" />
        <el-table-column prop="positionType" label="岗位类型" width="120" />
        <el-table-column prop="allocationYear" label="年度" width="100" />
        <el-table-column label="匹配度" width="140">
          <template #default="{ row }">
            <el-progress v-if="row.matchScore" :percentage="row.matchScore" :stroke-width="14" />
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column label="学校确认" width="120">
          <template #default="{ row }">
            <el-tag :type="statusType(row.schoolConfirmStatus)">{{ statusLabel(row.schoolConfirmStatus) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="学生确认" width="120">
          <template #default="{ row }">
            <el-tag :type="statusType(row.studentConfirmStatus)">{{ statusLabel(row.studentConfirmStatus) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="最终状态" width="120">
          <template #default="{ row }">
            <el-tag :type="statusType(row.finalStatus)">{{ statusLabel(row.finalStatus) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" width="200">
          <template #default="{ row }">
            <el-button link type="primary" @click="openDetailDialog(row)">查看</el-button>
            <el-button
              v-if="isSchoolUser && row.schoolConfirmStatus === 'PENDING'"
              link
              type="success"
              @click="openConfirmDialog(row)"
            >
              学校确认
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.current"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="loadRecords"
          @size-change="handleSizeChange"
        />
      </div>
    </el-card>

    <el-dialog v-model="confirmDialogVisible" title="学校确认" width="520px">
      <el-form label-width="100px">
        <el-form-item label="确认结果">
          <el-radio-group v-model="confirmForm.confirmStatus">
            <el-radio label="CONFIRMED">确认接收</el-radio>
            <el-radio label="REJECTED">拒绝接收</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="意见">
          <el-input v-model="confirmForm.opinion" type="textarea" :rows="4" placeholder="可输入补充说明" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="confirmDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitConfirm">提交</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailDialogVisible" title="分配详情" width="720px">
      <el-descriptions v-if="currentRecord" :column="2" border>
        <el-descriptions-item label="分配编号">{{ currentRecord.allocationNo }}</el-descriptions-item>
        <el-descriptions-item label="分配年度">{{ currentRecord.allocationYear || '-' }}</el-descriptions-item>
        <el-descriptions-item label="学生">{{ currentRecord.studentName || '-' }}</el-descriptions-item>
        <el-descriptions-item label="学校">{{ currentRecord.schoolName || '-' }}</el-descriptions-item>
        <el-descriptions-item label="学科">{{ currentRecord.subject || '-' }}</el-descriptions-item>
        <el-descriptions-item label="岗位类型">{{ currentRecord.positionType || '-' }}</el-descriptions-item>
        <el-descriptions-item label="匹配方式">{{ currentRecord.allocationMethod === 'AUTO' ? '自动匹配' : '手动调配' }}</el-descriptions-item>
        <el-descriptions-item label="匹配分数">{{ currentRecord.matchScore ?? '-' }}</el-descriptions-item>
        <el-descriptions-item label="匹配原因" :span="2">{{ currentRecord.matchReason || '-' }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ currentRecord.remark || '-' }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { Search, Refresh } from '@element-plus/icons-vue'
import { useAllocationList } from '@/features/allocation/hooks/useAllocationList'

const {
  loading,
  records,
  filters,
  pagination,
  confirmDialogVisible,
  detailDialogVisible,
  currentRecord,
  confirmForm,
  isSchoolUser,
  loadRecords,
  openConfirmDialog,
  submitConfirm,
  openDetailDialog,
  resetFilters
} = useAllocationList()

const handleSearch = () => {
  pagination.current = 1
  loadRecords()
}

const handleSizeChange = (size: number) => {
  pagination.size = size
  pagination.current = 1
  loadRecords()
}

const statusLabel = (status?: string) => {
  const mapper: Record<string, string> = {
    DRAFT: '草稿',
    PENDING: '待确认',
    CONFIRMED: '已确认',
    REJECTED: '已拒绝',
    CANCELLED: '已取消'
  }
  return mapper[status || ''] || status || '-'
}

const statusType = (status?: string) => {
  if (status === 'CONFIRMED') return 'success'
  if (status === 'PENDING') return 'warning'
  if (status === 'REJECTED' || status === 'CANCELLED') return 'danger'
  if (status === 'DRAFT') return 'info'
  return 'info'
}

onMounted(() => {
  loadRecords()
})
</script>

<style scoped>
.allocation-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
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
