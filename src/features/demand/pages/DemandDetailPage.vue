<!--
/**
 * 文件：src/features/demand/pages/DemandDetailPage.vue
 * 模块：需求详情
 * 作用：展示需求基本信息与审批记录
 * 数据来源：[真实 API] /demand/detail/:id
 * 依赖：Element Plus、demandService
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="demand-detail">
    <el-card v-loading="loading">
      <template #header>
        <div class="card-header">
          <span>需求详情</span>
          <el-button text type="primary" @click="router.back()">返回</el-button>
        </div>
      </template>

      <el-descriptions v-if="detail" :column="2" border>
        <el-descriptions-item label="需求编号">{{ detail.demandNo }}</el-descriptions-item>
        <el-descriptions-item label="审核状态">
          <el-tag v-if="detail.flowStatus === 'DRAFT'" type="info">草稿</el-tag>
          <el-tag v-else-if="detail.flowStatus === 'PENDING'" type="warning">审核中</el-tag>
          <el-tag v-else-if="detail.flowStatus === 'APPROVED'" type="success">已通过</el-tag>
          <el-tag v-else-if="detail.flowStatus === 'REJECTED'" type="danger">已拒绝</el-tag>
          <span v-else>{{ detail.flowStatus }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="学校名称">{{ detail.schoolInfo?.schoolName }}</el-descriptions-item>
        <el-descriptions-item label="所属地区">{{ detail.schoolInfo?.regionCode || '-' }}</el-descriptions-item>
        <el-descriptions-item label="需求年度">{{ detail.demandYear }}</el-descriptions-item>
        <el-descriptions-item label="预期到岗年度">{{ detail.expectedArrivalYear || '-' }}</el-descriptions-item>
        <el-descriptions-item label="学科">{{ detail.subject }}</el-descriptions-item>
        <el-descriptions-item label="岗位类型">{{ detail.positionType || '-' }}</el-descriptions-item>
        <el-descriptions-item label="需求人数">
          <el-tag type="primary">{{ detail.demandCount }}人</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="紧急程度">
          <el-tag v-if="detail.urgencyLevel === 'URGENT'" type="danger">紧急</el-tag>
          <el-tag v-else-if="detail.urgencyLevel === 'HIGH'" type="warning">较急</el-tag>
          <el-tag v-else type="info">一般</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="学历要求">{{ detail.educationRequirement || '-' }}</el-descriptions-item>
        <el-descriptions-item label="专业要求">{{ detail.majorRequirement || '-' }}</el-descriptions-item>
        <el-descriptions-item label="需求原因" :span="2">{{ detail.demandReason || '-' }}</el-descriptions-item>
        <el-descriptions-item label="详细说明" :span="2">{{ detail.reasonDetail || '-' }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ detail.remark || '-' }}</el-descriptions-item>
        <el-descriptions-item label="创建时间" :span="2">{{ detail.createTime }}</el-descriptions-item>
      </el-descriptions>
      <el-empty v-else description="未找到需求详情" />

      <el-divider content-position="left">审批记录</el-divider>
      <el-timeline v-if="detail?.approvalRecords?.length">
        <el-timeline-item v-for="record in detail?.approvalRecords" :key="record.approvalTime" :timestamp="record.approvalTime">
          <el-card>
            <p><strong>审批人：</strong>{{ record.approverName }}（{{ record.approverLevel || '未知级别' }}）</p>
            <p>
              <strong>审批动作：</strong>
              <el-tag v-if="record.approvalAction === 'APPROVE'" type="success">通过</el-tag>
              <el-tag v-else-if="record.approvalAction === 'REJECT'" type="danger">拒绝</el-tag>
              <el-tag v-else type="warning">退回</el-tag>
            </p>
            <p v-if="record.approvalOpinion"><strong>审批意见：</strong>{{ record.approvalOpinion }}</p>
          </el-card>
        </el-timeline-item>
      </el-timeline>
      <el-empty v-else description="暂无审批记录" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { fetchDemandDetail } from '@/features/demand/services/demandService'
import type { DemandDetail } from '@/features/demand/types/demand.types'

const route = useRoute()
const router = useRouter()
const loading = ref(false)
const detail = ref<DemandDetail | null>(null)

// 中文注释：
// loadDetail()
// 作用：请求需求详情
// 参数：无
// 返回：Promise<void>
const loadDetail = async () => {
  const id = Number(route.params.id)
  if (!id) {
    ElMessage.error('缺少需求ID')
    router.back()
    return
  }
  loading.value = true
  try {
    const { data } = await fetchDemandDetail(id)
    detail.value = data
  } catch (error) {
    ElMessage.error('加载详情失败')
  } finally {
    loading.value = false
  }
}

loadDetail()
</script>

<style scoped>
.demand-detail {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

:deep(.el-divider__text) {
  font-weight: 600;
}
</style>
