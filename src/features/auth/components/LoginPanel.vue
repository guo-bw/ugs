<!--
/**
 * 文件：src/features/auth/components/LoginPanel.vue
 * 模块：认证组件
 * 作用：承载登录表单UI与交互
 * 数据来源：[真实 API] 登录接口
 * 依赖：Element Plus、useAuthForm
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <el-card class="login-panel" shadow="hover">
    <div class="login-panel__header">
      <h1>UGS教师人才流转系统</h1>
      <p>University-Government-School Talent Flow</p>
    </div>
    <el-form ref="formRef" :model="form" :rules="rules" label-position="top" @keyup.enter="submit">
      <el-form-item label="用户名" prop="username">
        <el-input v-model="form.username" placeholder="请输入用户名" :prefix-icon="User" />
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model="form.password" type="password" show-password placeholder="请输入密码" :prefix-icon="Lock" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :loading="loading" class="login-panel__button" @click="submit">
          登录
        </el-button>
      </el-form-item>
    </el-form>
    <p class="login-panel__hint">默认账号 admin / admin123 · 支持7类角色</p>
  </el-card>
</template>

<script setup lang="ts">
import { User, Lock } from '@element-plus/icons-vue'
import { useAuthForm } from '@/features/auth/hooks/useAuthForm'

const emit = defineEmits<{ (e: 'success'): void }>()
const { formRef, form, rules, loading, handleSubmit } = useAuthForm()

// 中文注释：
// submit()
// 作用：触发useAuthForm的handleSubmit，并在成功后向父组件派发success事件
// 约束：
//  - 父组件需监听success以跳转
// 参数：
//  - 无
// 返回：Promise<void>
// 示例：
//  await submit()
const submit = async () => {
  const ok = await handleSubmit()
  if (ok) {
    emit('success')
  }
}
</script>

<style scoped>
.login-panel {
  width: 420px;
}

.login-panel__header {
  text-align: center;
  margin-bottom: 24px;
}

.login-panel__header h1 {
  margin: 0;
  font-size: 26px;
}

.login-panel__header p {
  margin: 4px 0 0;
  color: var(--ugs-subtext);
  font-size: 14px;
}

.login-panel__button {
  width: 100%;
}

.login-panel__hint {
  text-align: center;
  color: var(--ugs-subtext);
  font-size: 13px;
}
</style>
