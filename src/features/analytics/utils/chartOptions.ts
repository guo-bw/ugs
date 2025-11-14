/**
 * 文件：src/features/analytics/utils/chartOptions.ts
 * 模块：analytics工具
 * 作用：构建常用 ECharts 配置项
 * 数据来源：[临时硬编码] 由页面层传入的统计数据
 * 依赖：ECharts 5
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import type { EChartsCoreOption, SeriesOption } from 'echarts'

interface PieOptionConfig {
  title: string
  data: Array<{ name: string; value: number }>
  colors?: string[]
  donut?: boolean
}

interface SimpleBarConfig {
  title: string
  data: Array<{ name: string; value: number }>
  color?: string
  horizontal?: boolean
}

interface StackedBarConfig {
  title: string
  categories: string[]
  series: Array<{ name: string; data: number[]; color?: string }>
}

// 中文注释：
// buildPieOption(config)
// 作用：生成带有标题、图例与提示信息的饼图配置
// 约束：
//  - data 数组长度控制在 20 条以内，避免图例溢出
//  - donut 参数仅在需要环形图时启用
// 参数：
//  - config: PieOptionConfig（必填）
// 返回：EChartsCoreOption - 可直接透传给图表组件
export function buildPieOption(config: PieOptionConfig): EChartsCoreOption {
  const { title, data, donut = false, colors } = config
  return {
    color: colors,
    title: {
      text: title,
      left: 'center',
      textStyle: { fontSize: 14, fontWeight: 500 }
    },
    tooltip: {
      trigger: 'item'
    },
    legend: {
      bottom: 0,
      type: 'scroll'
    },
    series: [
      {
        type: 'pie',
        radius: donut ? ['40%', '70%'] : ['0%', '65%'],
        center: ['50%', '50%'],
        data,
        label: {
          formatter: '{b}: {c} ({d}%)'
        }
      }
    ]
  }
}

// 中文注释：
// buildBarOption(config)
// 作用：生成简单柱状图配置，可选水平/垂直方向
// 约束：
//  - data 名称字段会映射到类目轴
//  - 横向模式用于名称较长的场景
// 参数：
//  - config: SimpleBarConfig（必填）
// 返回：EChartsCoreOption - 柱状图配置
export function buildBarOption(config: SimpleBarConfig): EChartsCoreOption {
  const { title, data, color = '#2563eb', horizontal = false } = config
  const categories = data.map(item => item.name)
  const values = data.map(item => item.value)
  const baseAxis = {
    type: 'category',
    data: categories,
    axisLabel: { interval: 0 }
  }
  const valueAxis = {
    type: 'value'
  }

  return {
    title: {
      text: title,
      left: 'center',
      textStyle: { fontSize: 14, fontWeight: 500 }
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    grid: {
      top: 50,
      left: horizontal ? 120 : 40,
      right: 20,
      bottom: 40
    },
    xAxis: horizontal ? valueAxis : baseAxis,
    yAxis: horizontal ? baseAxis : valueAxis,
    series: [
      {
        type: 'bar',
        data: values,
        itemStyle: { color },
        label: {
          show: true,
          position: horizontal ? 'right' : 'top'
        }
      } as SeriesOption
    ]
  }
}

// 中文注释：
// buildStackedBarOption(config)
// 作用：生成对比多序列的分组柱状图
// 约束：
//  - series 数量建议 ≤ 3 以保证阅读性
//  - categories 与各 series data 长度需要一致
// 参数：
//  - config: StackedBarConfig（必填）
// 返回：EChartsCoreOption - 多序列柱状图配置
export function buildStackedBarOption(config: StackedBarConfig): EChartsCoreOption {
  const { title, categories, series } = config
  return {
    title: {
      text: title,
      left: 'center',
      textStyle: { fontSize: 14, fontWeight: 500 }
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      top: 30
    },
    grid: {
      top: 70,
      left: 40,
      right: 20,
      bottom: 40
    },
    xAxis: {
      type: 'category',
      data: categories,
      axisLabel: { interval: 0 }
    },
    yAxis: {
      type: 'value'
    },
    series: series.map(item => ({
      type: 'bar',
      name: item.name,
      data: item.data,
      itemStyle: item.color ? { color: item.color } : undefined,
      emphasis: { focus: 'series' }
    }))
  }
}
