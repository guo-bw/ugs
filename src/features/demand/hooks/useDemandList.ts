/**
 * 文件：src/features/demand/hooks/useDemandList.ts
 * 模块：需求Hook
 * 作用：提供需求列表的查询、审批、撤回逻辑
 * 数据来源：[真实 API] /demand/list 等
 * 依赖：Element Plus、demandService
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { fetchDemandList, approveDemand, withdrawDemand } from '@/features/demand/services/demandService'
import type { ApprovalPayload, DemandEntity, DemandQuery } from '@/features/demand/types/demand.types'

// 中文注释：
// useDemandList()
// 作用：封装需求列表的状态管理与动作
// 约束：
//  - 依赖Element Plus消息组件
// 参数：无
// 返回：列表数据、筛选器、审批对话框控制与操作函数
// 示例：
//  const { list, loadList } = useDemandList()
export function useDemandList() {
  const filters = reactive<DemandQuery>({
    current: 1,
    size: 10,
    demandYear: '',
    subject: '',
    flowStatus: ''
  })
  const total = ref(0)
  const loading = ref(false)
  const list = ref<DemandEntity[]>([])
  const approveDialogVisible = ref(false)
  const currentDemandId = ref<number | null>(null)
  const approveForm = reactive<ApprovalPayload>({
    id: 0,
    approvalAction: 'APPROVE',
    approvalOpinion: ''
  })

  // 中文注释：
  // loadList()
  // 作用：根据当前filters向后端请求列表
  // 约束：
  //  - filters.current/size需合法
  // 参数：无
  // 返回：Promise<void>
  // 示例：
  //  await loadList()
  const loadList = async () => {
    loading.value = true
    try {
      const { data } = await fetchDemandList(filters)
      list.value = data.list
      total.value = data.total
    } finally {
      loading.value = false
    }
  }

  // 中文注释：
  // handleSearch()
  // 作用：重置页码后重新加载列表
  // 约束：无
  // 参数：无
  // 返回：Promise<void>
  // 示例：
  //  await handleSearch()
  const handleSearch = async () => {
    filters.current = 1
    await loadList()
  }

  // 中文注释：
  // handleReset()
  // 作用：清空筛选项并刷新
  // 约束：无
  // 参数：无
  // 返回：Promise<void>
  // 示例：
  //  await handleReset()
  const handleReset = async () => {
    filters.demandYear = ''
    filters.subject = ''
    filters.flowStatus = ''
    await handleSearch()
  }

  // 中文注释：
  // openApproveDialog(row)
  // 作用：打开审批对话框并记录当前需求ID
  // 约束：
  //  - row需包含id
  // 参数：
  //  - row: DemandEntity
  // 返回：void
  // 示例：
  //  openApproveDialog(row)
  const openApproveDialog = (row: DemandEntity) => {
    approveDialogVisible.value = true
    approveForm.id = row.id
    approveForm.approvalAction = 'APPROVE'
    approveForm.approvalOpinion = ''
    currentDemandId.value = row.id
  }

  // 中文注释：
  // submitApprove()
  // 作用：调用审批接口并刷新列表
  // 约束：
  //  - currentDemandId需存在
  // 参数：无
  // 返回：Promise<void>
  // 示例：
  //  await submitApprove()
  const submitApprove = async () => {
    if (!currentDemandId.value) return
    await approveDemand({ ...approveForm })
    ElMessage.success('审批已提交')
    approveDialogVisible.value = false
    await loadList()
  }

  // 中文注释：
  // handleWithdraw(row)
  // 作用：撤回指定需求
  // 约束：
  //  - 需要用户确认
  // 参数：
  //  - row: DemandEntity
  // 返回：Promise<void>
  // 示例：
  //  await handleWithdraw(row)
  const handleWithdraw = async (row: DemandEntity) => {
    await ElMessageBox.confirm(`确定撤回需求 ${row.demandNo} 吗？`, '提示', {
      confirmButtonText: '撤回',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await withdrawDemand(row.id)
    ElMessage.success('已撤回')
    await loadList()
  }

  return {
    filters,
    total,
    loading,
    list,
    approveDialogVisible,
    approveForm,
    loadList,
    handleSearch,
    handleReset,
    openApproveDialog,
    submitApprove,
    handleWithdraw
  }
}
