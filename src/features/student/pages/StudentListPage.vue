<!--
/**
 * 文件：src/features/student/pages/StudentListPage.vue
 * 模块：学生管理
 * 作用：提供学生筛选、表格与详情弹窗
 * 数据来源：[真实 API] /student/list
 * 依赖：useStudentList、Element Plus
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div class="student-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>学生管理</span>
        </div>
      </template>
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="入学年度">
            <el-date-picker v-model="searchForm.enrollmentYear" type="year" placeholder="选择年度" value-format="YYYY" />
          </el-form-item>
          <el-form-item label="分配状态">
            <el-select v-model="searchForm.allocationStatus" placeholder="全部" clearable>
              <el-option label="培养中" value="TRAINING" />
              <el-option label="已毕业" value="GRADUATED" />
              <el-option label="已分配" value="ALLOCATED" />
              <el-option label="已就业" value="EMPLOYED" />
            </el-select>
          </el-form-item>
          <el-form-item label="关键字">
            <el-input v-model="searchForm.keyword" placeholder="姓名/学号" clearable />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :icon="Search" @click="handleSearch">查询</el-button>
            <el-button :icon="Refresh" @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <el-table :data="students" border stripe v-loading="loading">
        <el-table-column prop="studentNo" label="学号" width="120" />
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="gender" label="性别" width="80">
          <template #default="{ row }">{{ row.gender === 'MALE' ? '男' : '女' }}</template>
        </el-table-column>
        <el-table-column prop="universityName" label="培养高校" width="180" />
        <el-table-column prop="major" label="专业" width="120" />
        <el-table-column prop="subject" label="学科方向" width="120" />
        <el-table-column prop="enrollmentYear" label="入学年度" width="100" />
        <el-table-column prop="graduationYear" label="毕业年度" width="100" />
        <el-table-column prop="educationLevel" label="学历" width="100" />
        <el-table-column prop="gpa" label="绩点" width="80" />
        <el-table-column prop="allocationStatus" label="分配状态" width="120">
          <template #default="{ row }">
            <el-tag v-if="row.allocationStatus === 'TRAINING'" type="primary">培养中</el-tag>
            <el-tag v-else-if="row.allocationStatus === 'GRADUATED'" type="success">已毕业</el-tag>
            <el-tag v-else-if="row.allocationStatus === 'ALLOCATED'" type="warning">已分配</el-tag>
            <el-tag v-else-if="row.allocationStatus === 'EMPLOYED'" type="success">已就业</el-tag>
            <span v-else>{{ row.allocationStatus || '-' }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="openDetail(row)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.current"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next"
          @current-change="loadStudents"
          @size-change="() => { pagination.current = 1; loadStudents() }"
        />
      </div>
    </el-card>

    <el-dialog v-model="detailDialogVisible" title="学生详情" width="720px">
      <el-descriptions v-if="currentStudent" :column="2" border>
        <el-descriptions-item label="学号">{{ currentStudent.studentNo }}</el-descriptions-item>
        <el-descriptions-item label="姓名">{{ currentStudent.name }}</el-descriptions-item>
        <el-descriptions-item label="性别">{{ currentStudent.gender === 'MALE' ? '男' : '女' }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ currentStudent.phone || '-' }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ currentStudent.email || '-' }}</el-descriptions-item>
        <el-descriptions-item label="培养高校">{{ currentStudent.universityName || '-' }}</el-descriptions-item>
        <el-descriptions-item label="专业">{{ currentStudent.major || '-' }}</el-descriptions-item>
        <el-descriptions-item label="学科方向">{{ currentStudent.subject || '-' }}</el-descriptions-item>
        <el-descriptions-item label="入学年度">{{ currentStudent.enrollmentYear || '-' }}</el-descriptions-item>
        <el-descriptions-item label="毕业年度">{{ currentStudent.graduationYear || '-' }}</el-descriptions-item>
        <el-descriptions-item label="绩点">{{ currentStudent.gpa ?? '-' }}</el-descriptions-item>
        <el-descriptions-item label="排名">{{ currentStudent.ranking ?? '-' }}</el-descriptions-item>
        <el-descriptions-item label="分配状态" :span="2">
          <el-tag v-if="currentStudent.allocationStatus === 'TRAINING'" type="primary">培养中</el-tag>
          <el-tag v-else-if="currentStudent.allocationStatus === 'GRADUATED'" type="success">已毕业</el-tag>
          <el-tag v-else-if="currentStudent.allocationStatus === 'ALLOCATED'" type="warning">已分配</el-tag>
          <el-tag v-else-if="currentStudent.allocationStatus === 'EMPLOYED'" type="success">已就业</el-tag>
          <span v-else>{{ currentStudent.allocationStatus || '-' }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ currentStudent.remark || '-' }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { Search, Refresh } from '@element-plus/icons-vue'
import { useStudentList } from '@/features/student/hooks/useStudentList'

const {
  loading,
  students,
  searchForm,
  pagination,
  detailDialogVisible,
  currentStudent,
  loadStudents,
  openDetail
} = useStudentList()

const handleSearch = () => {
  pagination.current = 1
  loadStudents()
}

const handleReset = () => {
  searchForm.enrollmentYear = ''
  searchForm.allocationStatus = ''
  searchForm.keyword = ''
  handleSearch()
}

onMounted(() => {
  loadStudents()
})
</script>

<style scoped>
.student-page {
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
