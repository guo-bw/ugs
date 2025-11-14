<!--
/**
 * 文件：src/features/dashboard/components/StatsGrid.vue
 * 模块：工作台组件
 * 作用：展示角色统计卡片
 * 数据来源：[临时硬编码] roleConfigMap
 * 依赖：Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <el-row :gutter="16">
    <el-col v-for="card in stats" :key="card.title" :span="6">
      <el-card shadow="hover">
        <div class="stat-card">
          <div class="stat-card__icon" :style="{ backgroundColor: `${card.color}22` }">
            <el-icon :size="28" :color="card.color">
              <component :is="resolveIcon(card.icon)" />
            </el-icon>
          </div>
          <div>
            <div class="stat-card__title">{{ card.title }}</div>
            <div class="stat-card__value">{{ card.value }}</div>
          </div>
        </div>
      </el-card>
    </el-col>
  </el-row>
</template>

<script setup lang="ts">
import { Document, User, Connection, Calendar, Checked, DataAnalysis, Setting } from '@element-plus/icons-vue'
import type { StatCard } from '@/features/dashboard/types/dashboard.types'

defineProps<{ stats: StatCard[] }>()

const iconMap = { Document, User, Connection, Calendar, Checked, DataAnalysis, Setting }

// 中文注释：
// resolveIcon(name)
// 作用：返回统计卡片配置对应的图标
// 约束：
//  - name必须存在于定义列表
// 参数：
//  - name: string
// 返回：组件
// 示例：
//  resolveIcon('Document')
const resolveIcon = (name: keyof typeof iconMap) => iconMap[name] || Setting
</script>

<style scoped>
.stat-card {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stat-card__icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-card__title {
  font-size: 14px;
  color: var(--ugs-subtext);
}

.stat-card__value {
  font-size: 22px;
  font-weight: 700;
}
</style>
