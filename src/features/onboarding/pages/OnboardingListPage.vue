<!--
/**
 * 文件：src/features/onboarding/pages/OnboardingListPage.vue
 * 模块：报到管理
 * 作用：呈现教师报到列表，支持材料审核与确认到岗
 * 数据来源：[真实 API] /onboarding/*
 * 依赖：useOnboardingList、Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="onboarding-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>报到管理</span>
        </div>
      </template>
      <div class="search-form">
        <el-form :inline="true" :model="filters">
          <el-form-item label="状态">
            <el-select v-model="filters.onboardingStatus" placeholder="全部" clearable>
              <el-option label="待报到" value="PENDING" />
              <el-option label="已到岗" value="ARRIVED" />
              <el-option label="延迟报到" value="DELAYED" />
              <el-option label="未报到" value="ABSENT" />
            </el-select>
          </el-form-item>
          <el-form-item label="年度">
            <el-date-picker v-model="filters.year" type="year" value-format="YYYY" placeholder="选择年度" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :icon="Search" @click="handleSearch">查询</el-button>
            <el-button :icon="Refresh" @click="resetFilters">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <el-table :data="records" border stripe v-loading="loading">
        <el-table-column prop="studentName" label="教师" width="120" />
        <el-table-column prop="expectedArrivalDate" label="预期到岗" width="140" />
        <el-table-column prop="actualArrivalDate" label="实际到岗" width="140" />
        <el-table-column prop="onboardingStatus" label="状态" width="120">
          <template #default="{ row }">
            <el-tag :type="statusType(row.onboardingStatus)">{{ statusLabel(row.onboardingStatus) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="材料提交" width="200">
          <template #default="{ row }">
            <el-space>
              <el-tag :type="row.idCardSubmitted ? 'success' : 'info'" size="small">身份证</el-tag>
              <el-tag :type="row.diplomaSubmitted ? 'success' : 'info'" size="small">毕业证</el-tag>
              <el-tag :type="row.certificateSubmitted ? 'success' : 'info'" size="small">资格证</el-tag>
            </el-space>
          </template>
        </el-table-column>
        <el-table-column label="流程状态" width="180">
          <template #default="{ row }">
            <el-space>
              <el-tag :type="row.contractSigned ? 'success' : 'info'" size="small">合同</el-tag>
              <el-tag :type="row.trainingCompleted ? 'success' : 'info'" size="small">培训</el-tag>
            </el-space>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" width="240">
          <template #default="{ row }">
            <el-button link type="primary" @click="openDetailDialog(row)">查看</el-button>
            <el-button v-if="row.onboardingStatus === 'PENDING'" link type="warning" @click="openAuditDialog(row)">审核材料</el-button>
            <el-button v-if="row.onboardingStatus === 'PENDING'" link type="success" @click="confirmArrival(row)">确认到岗</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.current"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          layout="total, prev, pager, next"
          @current-change="loadRecords"
        />
      </div>
    </el-card>

    <el-dialog v-model="auditDialogVisible" title="材料审核" width="520px">
      <el-form label-width="120px">
        <el-form-item label="身份证">
          <el-switch v-model="auditForm.idCardSubmitted" />
        </el-form-item>
        <el-form-item label="毕业证">
          <el-switch v-model="auditForm.diplomaSubmitted" />
        </el-form-item>
        <el-form-item label="学位证">
          <el-switch v-model="auditForm.degreeSubmitted" />
        </el-form-item>
        <el-form-item label="资格证">
          <el-switch v-model="auditForm.certificateSubmitted" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="auditForm.notes" type="textarea" :rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="auditDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitAudit">提交</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailDialogVisible" title="报到详情" width="680px">
      <el-descriptions v-if="currentRecord" :column="2" border>
        <el-descriptions-item label="教师姓名">{{ currentRecord.studentName }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ statusLabel(currentRecord.onboardingStatus) }}</el-descriptions-item>
        <el-descriptions-item label="预期到岗">{{ currentRecord.expectedArrivalDate || '-' }}</el-descriptions-item>
        <el-descriptions-item label="实际到岗">{{ currentRecord.actualArrivalDate || '-' }}</el-descriptions-item>
        <el-descriptions-item label="材料提交" :span="2">
          <el-space>
            <el-tag :type="currentRecord.idCardSubmitted ? 'success' : 'info'">身份证</el-tag>
            <el-tag :type="currentRecord.diplomaSubmitted ? 'success' : 'info'">毕业证</el-tag>
            <el-tag :type="currentRecord.degreeSubmitted ? 'success' : 'info'">学位证</el-tag>
            <el-tag :type="currentRecord.certificateSubmitted ? 'success' : 'info'">资格证</el-tag>
          </el-space>
        </el-descriptions-item>
        <el-descriptions-item label="合同签订">{{ currentRecord.contractSigned ? '已签订' : '未签订' }}</el-descriptions-item>
        <el-descriptions-item label="培训完成">{{ currentRecord.trainingCompleted ? '已完成' : '未完成' }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ currentRecord.notes || '-' }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { Search, Refresh } from '@element-plus/icons-vue'
import { useOnboardingList } from '@/features/onboarding/hooks/useOnboardingList'

const {
  loading,
  records,
  filters,
  pagination,
  auditDialogVisible,
  detailDialogVisible,
  currentRecord,
  auditForm,
  loadRecords,
  openAuditDialog,
  submitAudit,
  confirmArrival,
  openDetailDialog,
  resetFilters
} = useOnboardingList()

const handleSearch = () => {
  pagination.current = 1
  loadRecords()
}

const statusLabel = (status?: string) => {
  const map: Record<string, string> = {
    PENDING: '待报到',
    ARRIVED: '已到岗',
    DELAYED: '延迟',
    ABSENT: '未报到'
  }
  return map[status || ''] || status || '-'
}

const statusType = (status?: string) => {
  if (status === 'ARRIVED') return 'success'
  if (status === 'PENDING') return 'warning'
  if (status === 'DELAYED' || status === 'ABSENT') return 'danger'
  return 'info'
}

onMounted(() => {
  loadRecords()
})
</script>

<style scoped>
.onboarding-page {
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
