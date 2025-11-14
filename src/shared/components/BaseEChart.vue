<!--
/**
 * 文件：src/shared/components/BaseEChart.vue
 * 模块：通用图表组件
 * 作用：统一封装 ECharts 实例与自适应逻辑
 * 数据来源：[混合模式] 传入 options 中的数据集
 * 依赖：Vue 3、ECharts 5
 * @created 2025-11-14
 * @modified 2025-11-14
 */
-->
<template>
  <div ref="chartRef" class="base-echart" :style="{ height }"></div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { PropType } from 'vue'
import * as echarts from 'echarts/core'
import { BarChart, LineChart, PieChart } from 'echarts/charts'
import {
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { ECharts, EChartsCoreOption } from 'echarts'

echarts.use([
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  PieChart,
  BarChart,
  LineChart,
  CanvasRenderer
])

const props = defineProps({
  height: {
    type: String,
    default: '320px'
  },
  options: {
    type: Object as PropType<EChartsCoreOption>,
    required: true
  }
})

const chartRef = ref<HTMLDivElement | null>(null)
let chartInstance: ECharts | null = null

// 中文注释：
// initChart()
// 作用：初始化并渲染图表实例
// 约束：
//  - chartRef 指向的 DOM 必须先挂载
//  - 依赖 window 环境用于自适应
// 参数：无
// 返回：void
const initChart = async () => {
  await nextTick()
  if (!chartRef.value) return
  if (!chartInstance) {
    chartInstance = echarts.init(chartRef.value)
  }
  chartInstance.setOption(props.options, true)
}

// 中文注释：
// resizeChart()
// 作用：在布局变化时调整图表尺寸
// 约束：
//  - chartInstance 初始化完成后才生效
// 参数：无
// 返回：void
const resizeChart = () => {
  chartInstance?.resize()
}

watch(
  () => props.options,
  () => {
    if (chartInstance) {
      chartInstance.setOption(props.options, true)
    } else {
      initChart()
    }
  },
  { deep: true }
)

onMounted(() => {
  initChart()
  window.addEventListener('resize', resizeChart)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeChart)
  chartInstance?.dispose()
  chartInstance = null
})
</script>

<style scoped>
.base-echart {
  width: 100%;
}
</style>
