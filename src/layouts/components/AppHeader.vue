<!--
/**
 * 文件：src/layouts/components/AppHeader.vue
 * 模块：导航
 * 作用：展示面包屑、用户信息与快捷操作
 * 数据来源：[临时硬编码] 面包屑基于路由元信息
 * 依赖：Element Plus、authService
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="header">
    <div class="header__left">
      <el-button
        :icon="collapsed ? Expand : Fold"
        circle
        @click="handleToggle"
      />
      <div class="header__breadcrumb">
        <span>首页</span>
        <el-icon><ArrowRight /></el-icon>
        <span>{{ routeTitle }}</span>
      </div>
    </div>
    <div class="header__right">
      <el-avatar :size="36" :icon="UserFilled" />
      <div class="header__user-text">
        <span class="user-name">{{ userStore.user?.realName || '未登录' }}</span>
        <span class="user-role">{{ roleLabel }}</span>
      </div>
      <el-dropdown @command="handleCommand">
        <span class="dropdown-trigger">
          菜单
          <el-icon><ArrowDown /></el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="logout">
              <el-icon><SwitchButton /></el-icon>
              退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Fold, Expand, ArrowDown, ArrowRight, SwitchButton, UserFilled } from '@element-plus/icons-vue'
import { useUserStore } from '@/shared/stores/userStore'
import { getRoleLabel } from '@/shared/utils/userRole'
import { logout } from '@/features/auth/services/authService'

const props = defineProps<{ collapsed: boolean }>()
const emit = defineEmits<{ (e: 'toggle-collapse'): void }>()
const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const roleLabel = computed(() => getRoleLabel(userStore.user?.userType))
const routeTitle = computed(() => (route.meta?.title as string) || '概览')

// 中文注释：
// handleToggle()
// 作用：通知父组件切换侧栏折叠态
// 约束：
//  - 通过emit触发，不直接修改父状态
// 参数：
//  - 无
// 返回：void
// 示例：
//  handleToggle()
const handleToggle = () => {
  emit('toggle-collapse')
}

// 中文注释：
// handleCommand(command)
// 作用：响应下拉菜单操作，目前仅支持退出登录
// 约束：
//  - command取值需在定义列表内
// 参数：
//  - command: string
// 返回：Promise<void>
// 示例：
//  handleCommand('logout')
const handleCommand = async (command: string) => {
  if (command !== 'logout') return
  try {
    await ElMessageBox.confirm('确定退出当前登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
  } catch {
    return
  }
  try {
    await logout()
  } catch (error) {
    console.warn('登出接口调用失败', error)
  } finally {
    userStore.forceLogout()
    ElMessage.success('您已退出登录')
    router.push('/login')
  }
}
</script>

<style scoped>
.header {
  height: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}

.header__left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header__breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--ugs-subtext);
}

.header__right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header__user-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.user-name {
  font-weight: 600;
}

.user-role {
  font-size: 12px;
  color: var(--ugs-subtext);
}

.dropdown-trigger {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--ugs-text);
}
</style>
