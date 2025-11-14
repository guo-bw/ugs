<!--
/**
 * 文件：src/layouts/AppShell.vue
 * 模块：布局
 * 作用：提供侧边栏+头部+内容区域骨架
 * 数据来源：[临时硬编码] 布局遵循设计规范
 * 依赖：Element Plus、Sidebar/Header组件
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <el-container class="app-shell">
    <el-aside :width="isCollapsed ? '72px' : '220px'" class="app-shell__sidebar">
      <AppSidebar :collapsed="isCollapsed" />
    </el-aside>
    <el-container>
      <el-header class="app-shell__header">
        <AppHeader :collapsed="isCollapsed" @toggle-collapse="toggleCollapse" />
      </el-header>
      <el-main class="app-shell__content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppSidebar from '@/layouts/components/AppSidebar.vue'
import AppHeader from '@/layouts/components/AppHeader.vue'
import { usePageTitle } from '@/shared/hooks/usePageTitle'

const isCollapsed = ref(false)
usePageTitle()

// 中文注释：
// toggleCollapse()
// 作用：切换侧边栏折叠态
// 约束：
//  - 仅影响当前布局实例
// 参数：
//  - 无
// 返回：void
// 示例：
//  toggleCollapse()
const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
}
</script>

<style scoped>
.app-shell {
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.app-shell__sidebar {
  background-color: #0f172a;
  color: #fff;
  transition: width 0.3s ease;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
}

.app-shell__header {
  background-color: #fff;
  border-bottom: 1px solid var(--ugs-border);
  padding: 0;
}

.app-shell__content {
  background: var(--ugs-bg);
  padding: 20px;
  overflow-y: auto;
}
</style>
