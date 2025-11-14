<!--
/**
 * 文件：src/layouts/components/AppSidebar.vue
 * 模块：导航
 * 作用：展示侧边栏菜单并根据角色动态过滤
 * 数据来源：[临时硬编码] menuConfig，后续可由后端下发
 * 依赖：Element Plus、Pinia、vue-router
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="sidebar">
    <div class="sidebar__logo">
      <span class="logo-main">UGS</span>
      <transition name="fade"><span v-if="!collapsed" class="logo-sub">人才流转系统</span></transition>
    </div>
    <el-menu
      :collapse="collapsed"
      :default-active="activePath"
      :unique-opened="true"
      background-color="transparent"
      text-color="#cbd5f5"
      active-text-color="#60a5fa"
      @select="handleSelect"
    >
      <template v-for="item in menus" :key="item.path">
        <el-sub-menu v-if="item.children?.length" :index="item.path">
          <template #title>
            <el-icon><component :is="resolveIcon(item.icon)" /></el-icon>
            <span>{{ item.title }}</span>
          </template>
          <el-menu-item v-for="child in item.children" :key="child.path" :index="child.path">
            {{ child.title }}
          </el-menu-item>
        </el-sub-menu>
        <el-menu-item v-else :index="item.path">
          <el-icon><component :is="resolveIcon(item.icon)" /></el-icon>
          <span>{{ item.title }}</span>
        </el-menu-item>
      </template>
    </el-menu>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { menuConfig, filterMenuByRole } from '@/config/navigation.config'
import { useUserStore } from '@/shared/stores/userStore'
import {
  House,
  Document,
  Calendar,
  User,
  Connection,
  Checked,
  DataAnalysis,
  Setting
} from '@element-plus/icons-vue'

defineProps<{ collapsed: boolean }>()

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const iconRegistry = {
  House,
  Document,
  Calendar,
  User,
  Connection,
  Checked,
  DataAnalysis,
  Setting
}

const menus = computed(() => {
  if (!userStore.userRole) return []
  return filterMenuByRole(menuConfig, userStore.userRole)
})

const activePath = computed(() => route.path)

// 中文注释：
// resolveIcon(name)
// 作用：根据配置名称返回Element Plus图标组件
// 约束：
//  - name必须存在于iconRegistry中，否则使用House
// 参数：
//  - name: string | undefined
// 返回：组件引用
// 示例：
//  const icon = resolveIcon('User')
const resolveIcon = (name?: keyof typeof iconRegistry) => {
  if (!name) return House
  return iconRegistry[name] || House
}

// 中文注释：
// handleSelect(index)
// 作用：响应菜单点击并导航到对应路由
// 约束：
//  - index需为合法路由路径
// 参数：
//  - index: string（必填）
// 返回：Promise<void>
// 示例：
//  handleSelect('/dashboard')
const handleSelect = (index: string) => {
  router.push(index)
}
</script>

<style scoped>
.sidebar {
  height: 100%;
  padding: 12px;
}

.sidebar__logo {
  height: 60px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding-left: 12px;
  font-weight: 600;
}

.logo-main {
  font-size: 20px;
  color: #f8fafc;
}

.logo-sub {
  font-size: 13px;
  color: #94a3b8;
}

:deep(.el-menu) {
  border-right: none;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
