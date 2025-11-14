<!--
/**
 * 文件：src/features/demand/components/DemandApproveDialog.vue
 * 模块：需求组件
 * 作用：封装审批弹窗
 * 数据来源：[真实 API]
 * 依赖：Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <el-dialog v-model="proxyVisible" title="审核需求" width="520px">
    <el-form label-width="100px">
      <el-form-item label="审核动作">
        <el-radio-group v-model="form.approvalAction">
          <el-radio label="APPROVE">通过</el-radio>
          <el-radio label="REJECT">拒绝</el-radio>
          <el-radio label="RETURN">退回</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="审核意见">
        <el-input v-model="form.approvalOpinion" type="textarea" :rows="4" placeholder="请输入" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="close">取消</el-button>
      <el-button type="primary" @click="$emit('submit')">提交</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ApprovalPayload } from '@/features/demand/types/demand.types'

const props = defineProps<{ visible: boolean; form: ApprovalPayload }>()
const emit = defineEmits<{ (e: 'update:visible', value: boolean): void; (e: 'submit'): void }>()

const proxyVisible = computed({
  get: () => props.visible,
  set: (value: boolean) => emit('update:visible', value)
})

// 中文注释：
// close()
// 作用：关闭弹窗
// 约束：
//  - 仅更新visible，不清理表单
// 参数：无
// 返回：void
// 示例：
//  close()
const close = () => emit('update:visible', false)

const form = props.form
</script>
