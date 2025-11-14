/**
 * 文件：src/features/student/hooks/useStudentList.ts
 * 模块：学生Hook
 * 作用：封装学生列表的筛选、分页与详情弹窗逻辑
 * 数据来源：[真实 API] /student/list
 * 依赖：Element Plus、studentService
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchStudentList } from '@/features/student/services/studentService'
import type { StudentEntity } from '@/features/student/types/student.types'

export function useStudentList() {
  const loading = ref(false)
  const students = ref<StudentEntity[]>([])
  const detailDialogVisible = ref(false)
  const currentStudent = ref<StudentEntity | null>(null)

  const searchForm = reactive({
    enrollmentYear: '',
    allocationStatus: '',
    keyword: ''
  })

  const pagination = reactive({ current: 1, size: 10, total: 0 })

  const loadStudents = async () => {
    loading.value = true
    try {
      const { data } = await fetchStudentList({
        current: pagination.current,
        size: pagination.size,
        enrollmentYear: searchForm.enrollmentYear || undefined,
        allocationStatus: searchForm.allocationStatus || undefined,
        keyword: searchForm.keyword || undefined
      })
      students.value = data.list
      pagination.total = data.total
    } catch (error) {
      ElMessage.error('加载学生数据失败')
    } finally {
      loading.value = false
    }
  }

  const openDetail = (student: StudentEntity) => {
    currentStudent.value = student
    detailDialogVisible.value = true
  }

  return {
    loading,
    students,
    searchForm,
    pagination,
    detailDialogVisible,
    currentStudent,
    loadStudents,
    openDetail
  }
}
