<!--
/**
 * 文件：src/features/system/pages/UserManagementPage.vue
 * 模块：系统管理
 * 作用：提供用户列表、创建、详情与管理操作
 * 数据来源：[真实 API] /system/user/*
 * 依赖：useSystemUsers、Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="user-management" v-loading="loading">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>用户管理</span>
          <el-button type="primary" :icon="Plus" @click="openCreateDialog">创建用户</el-button>
        </div>
      </template>
      <div class="search-form">
        <el-form :inline="true" :model="filters">
          <el-form-item label="用户类型">
            <el-select v-model="filters.userType" placeholder="全部" clearable>
              <el-option label="学校管理员" value="SCHOOL" />
              <el-option label="高校管理员" value="UNIVERSITY" />
              <el-option label="乡镇教育专干" value="TOWNSHIP" />
              <el-option label="县级教育局" value="COUNTY" />
              <el-option label="市级教育局" value="CITY" />
              <el-option label="省级教育厅" value="PROVINCE" />
              <el-option label="系统管理员" value="ADMIN" />
            </el-select>
          </el-form-item>
          <el-form-item label="关键字">
            <el-input v-model="filters.keyword" placeholder="用户名/姓名" clearable />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :icon="Search" @click="handleSearch">查询</el-button>
            <el-button :icon="Refresh" @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <el-table :data="records" border stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="username" label="用户名" width="140" />
        <el-table-column prop="realName" label="姓名" width="140" />
        <el-table-column prop="userType" label="类型" width="150">
          <template #default="{ row }">{{ roleLabel(row.userType) }}</template>
        </el-table-column>
        <el-table-column prop="phone" label="手机号" width="140" />
        <el-table-column prop="email" label="邮箱" width="200" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }"><el-tag :type="statusTag(row.status)">{{ statusLabel(row.status) }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="lastLoginTime" label="最后登录" width="180" />
        <el-table-column label="操作" fixed="right" width="240">
          <template #default="{ row }">
            <el-button link type="primary" @click="openDetailDialog(row)">查看</el-button>
            <el-button link type="warning" @click="resetPassword(row)">重置密码</el-button>
            <el-button link type="danger" @click="removeUser(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.current"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="loadUsers"
          @size-change="handleSizeChange"
        />
      </div>
    </el-card>

    <el-dialog v-model="createDialogVisible" title="创建用户" width="600px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password" show-password placeholder="请输入密码" />
        </el-form-item>
        <el-form-item label="真实姓名" prop="realName">
          <el-input v-model="form.realName" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="form.phone" placeholder="可选" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" placeholder="可选" />
        </el-form-item>
        <el-form-item label="用户类型" prop="userType">
          <el-select v-model="form.userType" placeholder="请选择">
            <el-option label="学校管理员" value="SCHOOL" />
            <el-option label="高校管理员" value="UNIVERSITY" />
            <el-option label="乡镇教育专干" value="TOWNSHIP" />
            <el-option label="县级教育局" value="COUNTY" />
            <el-option label="市级教育局" value="CITY" />
            <el-option label="省级教育厅" value="PROVINCE" />
            <el-option label="系统管理员" value="ADMIN" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="createDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="submitCreate">创建</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailDialogVisible" title="用户详情" width="680px">
      <el-descriptions v-if="currentUser" :column="2" border>
        <el-descriptions-item label="用户名">{{ currentUser.username }}</el-descriptions-item>
        <el-descriptions-item label="姓名">{{ currentUser.realName }}</el-descriptions-item>
        <el-descriptions-item label="类型">{{ roleLabel(currentUser.userType) }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ currentUser.phone || '-' }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ currentUser.email || '-' }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ statusLabel(currentUser.status || '') }}</el-descriptions-item>
        <el-descriptions-item label="登录次数">{{ currentUser.loginCount ?? '-' }}</el-descriptions-item>
        <el-descriptions-item label="最后登录IP">{{ currentUser.lastLoginIp || '-' }}</el-descriptions-item>
        <el-descriptions-item label="最后登录时间">{{ currentUser.lastLoginTime || '-' }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentUser.createTime || '-' }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ currentUser.updateTime || '-' }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { Plus, Search, Refresh } from '@element-plus/icons-vue'
import { useSystemUsers } from '@/features/system/hooks/useSystemUsers'
import { getRoleLabel } from '@/shared/utils/userRole'

const {
  loading,
  submitting,
  records,
  filters,
  pagination,
  detailDialogVisible,
  createDialogVisible,
  currentUser,
  form,
  formRef,
  rules,
  loadUsers,
  openCreateDialog,
  submitCreate,
  openDetailDialog,
  resetPassword,
  removeUser
} = useSystemUsers()

const handleSearch = () => {
  pagination.current = 1
  loadUsers()
}

const handleReset = () => {
  filters.userType = ''
  filters.keyword = ''
  handleSearch()
}

const handleSizeChange = (size: number) => {
  pagination.size = size
  pagination.current = 1
  loadUsers()
}

const roleLabel = (role: string) => getRoleLabel(role as any)

const statusLabel = (status: string) => {
  const map: Record<string, string> = {
    ACTIVE: '正常',
    DISABLED: '禁用',
    LOCKED: '锁定'
  }
  return map[status] || status || '-'
}

const statusTag = (status?: string) => {
  if (status === 'ACTIVE') return 'success'
  if (status === 'DISABLED') return 'danger'
  if (status === 'LOCKED') return 'warning'
  return 'info'
}

onMounted(loadUsers)
</script>

<style scoped>
.user-management {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.search-form {
  margin-bottom: 16px;
}

.pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
