import type { AppSettings } from "@/features/settings/types"
import type { BarPoint, CategoryStat, StatsRange, StatsResult } from "@/features/stats/types"
import type { Subscription } from "@/features/subscriptions/types"
import { formatPrice, getMonthlyCost } from "@/features/subscriptions/utils/subscriptionCalculations"

const CATEGORY_COLORS = ["#8d87f0", "#9fdb6f", "#7fdc9f", "#6b73ff", "#ffb366", "#a8b1ff"]

function rangeFactor(range: StatsRange): number {
  if (range === "month") return 1
  if (range === "year") return 12
  return 24
}

function subtitleOfRange(range: StatsRange): string {
  if (range === "month") return "本月预计花费"
  if (range === "year") return "本年预计花费"
  return "全部预计花费"
}

export function buildStatsResult(
  subscriptions: Subscription[],
  settings: AppSettings,
  range: StatsRange,
): StatsResult {
  const factor = rangeFactor(range)
  const active = subscriptions.filter((item) => item.status !== "cancelled")

  const totalAmount = active.reduce((sum, item) => sum + getMonthlyCost(item) * factor, 0)

  const categoryMap = new Map<string, { amount: number; count: number }>()

  for (const subscription of active) {
    const prev = categoryMap.get(subscription.category) ?? { amount: 0, count: 0 }
    prev.amount += getMonthlyCost(subscription) * factor
    prev.count += 1
    categoryMap.set(subscription.category, prev)
  }

  const categories: CategoryStat[] = Array.from(categoryMap.entries())
    .map(([category, value], index) => {
      const percent = totalAmount > 0 ? Math.round((value.amount / totalAmount) * 100) : 0
      return {
        category,
        amount: value.amount,
        count: value.count,
        percent,
        color: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
      }
    })
    .sort((a, b) => b.amount - a.amount)

  const barSeries: BarPoint[] = ["11月", "12月", "1月", "2月", "3月", "4月", "5月"].map((label, idx) => {
    const wave = 0.75 + ((idx % 3) * 0.1)
    const value = Number((totalAmount * wave).toFixed(2))
    return {
      label,
      value,
      active: idx === 4,
      bubbleText: idx === 4 ? formatPrice(totalAmount, settings.primaryCurrency) : undefined,
    }
  })

  return {
    totalAmount,
    totalText: formatPrice(totalAmount, settings.primaryCurrency),
    subtitle: subtitleOfRange(range),
    categories,
    barSeries,
  }
}
