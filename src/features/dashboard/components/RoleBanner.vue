<!--
/**
 * 文件：src/features/dashboard/components/RoleBanner.vue
 * 模块：工作台组件
 * 作用：展示欢迎语与角色说明
 * 数据来源：[临时硬编码] roleConfigMap
 * 依赖：Element Plus图标
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <el-card :style="{ borderLeft: `4px solid ${config.color}` }">
    <div class="banner">
      <div>
        <h2>{{ config.welcomeText }}</h2>
        <p class="banner__desc">{{ config.description }}</p>
      </div>
      <el-icon :size="64" :color="config.color">
        <component :is="resolveIcon(config.icon)" />
      </el-icon>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import {
  School,
  DataAnalysis,
  Setting,
  Document,
  User,
  Calendar,
  Connection,
  Checked,
  Bell
} from '@element-plus/icons-vue'
import type { RoleDashboardConfig } from '@/features/dashboard/types/dashboard.types'

defineProps<{ config: RoleDashboardConfig }>()

const iconMap = { School, DataAnalysis, Setting, Document, User, Calendar, Connection, Checked, Bell }

// 中文注释：
// resolveIcon(name)
// 作用：根据配置字符串映射到具体图标组件
// 约束：
//  - 未匹配时回退到Setting
// 参数：
//  - name: string
// 返回：组件
// 示例：
//  const icon = resolveIcon('User')
const resolveIcon = (name: keyof typeof iconMap) => {
  return iconMap[name] || Setting
}
</script>

<style scoped>
.banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.banner__desc {
  margin-top: 8px;
  color: var(--ugs-subtext);
}
</style>
