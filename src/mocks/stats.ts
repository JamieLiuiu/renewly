export type DonutSlice = {
  label: string
  percent: number
  amountText: string
  countText: string
  color: string
}

export const mockStatsSummary = {
  totalText: "¥ 6,317.28",
  subtitle: "本月预计花费",
}

export const mockDonutSlices: DonutSlice[] = [
  {
    label: "生活方式",
    percent: 98,
    amountText: "¥ 6,182.00",
    countText: "共订阅4个项目",
    color: "#8d87f0",
  },
  {
    label: "效率&工具",
    percent: 2,
    amountText: "¥ 135.28",
    countText: "共订阅2个项目",
    color: "#9fdb6f",
  },
]

export const mockBarSeries = [
  { label: "11月", value: 4200 },
  { label: "12月", value: 5980 },
  { label: "1月", value: 5420 },
  { label: "2月", value: 6100 },
  { label: "3月", value: 5700, active: true, bubbleText: "¥ 6,317.28" },
  { label: "4月", value: 5900 },
  { label: "5月", value: 5600 },
]
