<!--
/**
 * 文件：src/features/demand/components/DemandFilters.vue
 * 模块：需求组件
 * 作用：提供年度、学科、状态等筛选UI
 * 数据来源：[真实 API]
 * 依赖：Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <el-form :inline="true" :model="filters">
    <el-form-item label="需求年度">
      <el-date-picker v-model="filters.demandYear" type="year" placeholder="请选择" value-format="YYYY" />
    </el-form-item>
    <el-form-item label="学科">
      <el-input v-model="filters.subject" placeholder="请输入学科" clearable />
    </el-form-item>
    <el-form-item label="状态">
      <el-select v-model="filters.flowStatus" placeholder="请选择" clearable>
        <el-option label="草稿" value="DRAFT" />
        <el-option label="审核中" value="PENDING" />
        <el-option label="已通过" value="APPROVED" />
        <el-option label="已拒绝" value="REJECTED" />
      </el-select>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" :icon="Search" @click="$emit('search')">查询</el-button>
      <el-button :icon="Refresh" @click="$emit('reset')">重置</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import { Search, Refresh } from '@element-plus/icons-vue'
import type { DemandQuery } from '@/features/demand/types/demand.types'

withDefaults(defineProps<{ filters: DemandQuery }>(), {})
defineEmits<{ (e: 'search'): void; (e: 'reset'): void }>()
</script>
