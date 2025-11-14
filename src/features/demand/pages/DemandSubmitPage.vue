<!--
/**
 * 文件：src/features/demand/pages/DemandSubmitPage.vue
 * 模块：需求提交
 * 作用：提供教师需求申报表单并提交到后端
 * 数据来源：[真实 API] /demand/submit
 * 依赖：Element Plus、useDemandSubmit
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="demand-submit">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>提交教师需求</span>
          <el-button text type="primary" @click="router.back()">返回</el-button>
        </div>
      </template>

      <el-form ref="formRef" :model="form" :rules="rules" label-width="140px" class="submit-form">
        <el-divider content-position="left">基本信息</el-divider>
        <el-form-item label="学校ID" prop="schoolId">
          <el-input-number v-model="form.schoolId" :min="1" :max="999999" />
          <span class="form-tip">（后续可替换为学校下拉选择）</span>
        </el-form-item>
        <el-form-item label="需求年度" prop="demandYear">
          <el-date-picker v-model="form.demandYear" type="year" placeholder="选择年度" value-format="YYYY" />
        </el-form-item>
        <el-form-item label="预期到岗年度">
          <el-date-picker v-model="form.expectedArrivalYear" type="year" placeholder="选择年度" value-format="YYYY" />
        </el-form-item>

        <el-divider content-position="left">岗位需求</el-divider>
        <el-form-item label="学科" prop="subject">
          <el-select v-model="form.subject" placeholder="请选择学科">
            <el-option v-for="subject in subjectOptions" :key="subject.value" :label="subject.label" :value="subject.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="岗位类型" prop="positionType">
          <el-radio-group v-model="form.positionType">
            <el-radio v-for="job in jobOptions" :key="job.value" :label="job.value">{{ job.label }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="需求人数" prop="demandCount">
          <el-input-number v-model="form.demandCount" :min="1" :max="200" />
        </el-form-item>

        <el-divider content-position="left">任职要求</el-divider>
        <el-form-item label="学历要求" prop="educationRequirement">
          <el-select v-model="form.educationRequirement" placeholder="请选择">
            <el-option label="大专及以上" value="COLLEGE" />
            <el-option label="本科及以上" value="BACHELOR" />
            <el-option label="硕士及以上" value="MASTER" />
          </el-select>
        </el-form-item>
        <el-form-item label="专业要求">
          <el-input v-model="form.majorRequirement" placeholder="如：师范类专业" />
        </el-form-item>
        <el-form-item label="经验要求">
          <el-input v-model="form.experienceRequirement" type="textarea" :rows="3" placeholder="请填写经验或实践要求" />
        </el-form-item>
        <el-form-item label="证书要求">
          <el-input v-model="form.certificateRequirement" placeholder="如：教师资格证、普通话证书" />
        </el-form-item>

        <el-divider content-position="left">需求说明</el-divider>
        <el-form-item label="需求原因">
          <el-select v-model="form.demandReason" placeholder="请选择">
            <el-option label="退休" value="RETIREMENT" />
            <el-option label="调离" value="TRANSFER" />
            <el-option label="扩招" value="EXPANSION" />
            <el-option label="其他" value="OTHER" />
          </el-select>
        </el-form-item>
        <el-form-item label="详细说明">
          <el-input v-model="form.reasonDetail" type="textarea" :rows="4" placeholder="请描述需求背景" />
        </el-form-item>
        <el-form-item label="紧急程度">
          <el-radio-group v-model="form.urgencyLevel">
            <el-radio label="NORMAL">一般</el-radio>
            <el-radio label="HIGH">较急</el-radio>
            <el-radio label="URGENT">紧急</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="可填写其他补充" />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" :loading="submitting" @click="handleSubmit">提交</el-button>
          <el-button @click="reset">重置</el-button>
          <el-button link type="primary" @click="router.back()">返回</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useDemandSubmit } from '@/features/demand/hooks/useDemandSubmit'

const router = useRouter()
const { formRef, form, rules, submitting, submit, reset } = useDemandSubmit()

const subjectOptions = [
  { label: '语文', value: 'CHINESE' },
  { label: '数学', value: 'MATH' },
  { label: '英语', value: 'ENGLISH' },
  { label: '物理', value: 'PHYSICS' },
  { label: '化学', value: 'CHEMISTRY' },
  { label: '生物', value: 'BIOLOGY' },
  { label: '历史', value: 'HISTORY' },
  { label: '地理', value: 'GEOGRAPHY' },
  { label: '政治', value: 'POLITICS' },
  { label: '体育', value: 'PE' },
  { label: '音乐', value: 'MUSIC' },
  { label: '美术', value: 'ART' }
]

const jobOptions = [
  { label: '教师', value: 'TEACHER' },
  { label: '班主任', value: 'HEAD_TEACHER' },
  { label: '学科带头人', value: 'SUBJECT_LEADER' }
]

// 中文注释：
// handleSubmit()
// 作用：触发表单提交并在成功后跳转
// 参数：无
// 返回：Promise<void>
const handleSubmit = async () => {
  const success = await submit()
  if (success) {
    router.push('/demand/list')
  }
}
</script>

<style scoped>
.demand-submit {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.submit-form {
  max-width: 840px;
}

.form-tip {
  margin-left: 10px;
  font-size: 12px;
  color: #94a3b8;
}
</style>
