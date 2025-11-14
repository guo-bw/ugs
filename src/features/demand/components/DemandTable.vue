<!--
/**
 * 文件：src/features/demand/components/DemandTable.vue
 * 模块：需求组件
 * 作用：承载需求表格与分页
 * 数据来源：[真实 API]
 * 依赖：Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div>
    <el-table :data="rows" border stripe :loading="loading">
      <el-table-column prop="demandNo" label="需求编号" width="160" />
      <el-table-column prop="schoolName" label="学校" width="160" />
      <el-table-column prop="subject" label="学科" width="100" />
      <el-table-column prop="demandYear" label="年度" width="100" />
      <el-table-column prop="demandCount" label="人数" width="80" />
      <el-table-column prop="urgencyLevel" label="紧急程度" width="120">
        <template #default="{ row }">
          <el-tag :type="urgencyType(row.urgencyLevel)">{{ urgencyLabel(row.urgencyLevel) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="flowStatus" label="审核状态" width="120">
        <template #default="{ row }">
          <el-tag :type="statusType(row.flowStatus)">{{ statusLabel(row.flowStatus) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" width="180" />
      <el-table-column label="操作" fixed="right" width="220">
        <template #default="{ row }">
          <el-button link type="primary" @click="$emit('view', row)">查看</el-button>
          <el-button
            v-if="canApprove"
            link
            type="warning"
            @click="$emit('approve', row)"
          >
            审批
          </el-button>
          <el-button
            v-if="canWithdraw"
            link
            type="danger"
            @click="$emit('withdraw', row)"
          >
            撤回
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="table__pagination">
      <el-pagination
        v-model:current-page="current"
        v-model:page-size="pageSize"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        :page-sizes="[10, 20, 50, 100]"
        @current-change="$emit('page-change', $event)"
        @size-change="$emit('size-change', $event)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { DemandEntity } from '@/features/demand/types/demand.types'

withDefaults(defineProps<{
  rows: DemandEntity[]
  loading: boolean
  total: number
  current: number
  pageSize: number
  canApprove?: boolean
  canWithdraw?: boolean
}>(), {
  canApprove: false,
  canWithdraw: false
})

defineEmits<{
  (e: 'page-change', page: number): void
  (e: 'size-change', size: number): void
  (e: 'approve', row: DemandEntity): void
  (e: 'withdraw', row: DemandEntity): void
  (e: 'view', row: DemandEntity): void
}>()

// 中文注释：
// urgencyType(level)
// 作用：返回Element Tag类型
// 参数：
//  - level: DemandEntity['urgencyLevel']
// 返回：string
// 示例：
//  urgencyType('URGENT')
const urgencyType = (level: DemandEntity['urgencyLevel']) => {
  if (level === 'URGENT') return 'danger'
  if (level === 'HIGH') return 'warning'
  return 'info'
}

// 中文注释：
// urgencyLabel(level)
// 作用：返回紧急程度中文标签
// 参数：
//  - level: DemandEntity['urgencyLevel']
// 返回：string
// 示例：
//  urgencyLabel('URGENT')
const urgencyLabel = (level: DemandEntity['urgencyLevel']) => {
  if (level === 'URGENT') return '紧急'
  if (level === 'HIGH') return '较急'
  return '一般'
}

// 中文注释：
// statusType(status)
// 作用：将审核状态映射为标签类型
// 参数：
//  - status: DemandEntity['flowStatus']
// 返回：string
// 示例：
//  statusType('APPROVED')
const statusType = (status: DemandEntity['flowStatus']) => {
  if (status === 'APPROVED') return 'success'
  if (status === 'PENDING') return 'warning'
  if (status === 'REJECTED') return 'danger'
  return 'info'
}

// 中文注释：
// statusLabel(status)
// 作用：返回审核状态中文说明
// 参数：
//  - status: DemandEntity['flowStatus']
// 返回：string
// 示例：
//  statusLabel('DRAFT')
const statusLabel = (status: DemandEntity['flowStatus']) => {
  const map: Record<DemandEntity['flowStatus'], string> = {
    DRAFT: '草稿',
    PENDING: '审核中',
    APPROVED: '已通过',
    REJECTED: '已拒绝'
  }
  return map[status]
}
</script>

<style scoped>
.table__pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
