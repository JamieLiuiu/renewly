export type StatsRange = "month" | "year" | "all"

export type CategoryStat = {
  category: string
  amount: number
  count: number
  percent: number
  color: string
}

export type BarPoint = {
  label: string
  value: number
  active?: boolean
  bubbleText?: string
}

export type StatsResult = {
  totalAmount: number
  totalText: string
  subtitle: string
  categories: CategoryStat[]
  barSeries: BarPoint[]
}
