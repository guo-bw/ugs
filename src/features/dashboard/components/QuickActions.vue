<!--
/**
 * 文件：src/features/dashboard/components/QuickActions.vue
 * 模块：工作台组件
 * 作用：展示角色快捷操作按钮
 * 数据来源：[临时硬编码]
 * 依赖：Element Plus、vue-router
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <el-card>
    <div class="actions">
      <el-button
        v-for="action in actions"
        :key="action.path"
        :type="action.type || 'default'"
        :icon="resolveIcon(action.icon)"
        @click="go(action.path)"
      >
        {{ action.label }}
      </el-button>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import {
  Document,
  Connection,
  Calendar,
  User,
  Setting,
  Checked,
  DataAnalysis
} from '@element-plus/icons-vue'
import type { QuickAction } from '@/features/dashboard/types/dashboard.types'

const props = defineProps<{ actions: QuickAction[] }>()
const router = useRouter()

const iconMap = { Document, Connection, Calendar, User, Setting, Checked, DataAnalysis }

// 中文注释：
// resolveIcon(name)
// 作用：返回Element图标组件
// 约束：
//  - 未传icon时返回Document
// 参数：
//  - name: string | undefined
// 返回：组件
// 示例：
//  resolveIcon('User')
const resolveIcon = (name?: keyof typeof iconMap) => iconMap[name || 'Document']

// 中文注释：
// go(path)
// 作用：通过router跳转至目标路径
// 约束：
//  - path需存在
// 参数：
//  - path: string
// 返回：Promise<void>
// 示例：
//  go('/demand/list')
const go = (path: string) => router.push(path)
</script>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

:deep(.el-button) {
  min-width: 140px;
}
</style>
