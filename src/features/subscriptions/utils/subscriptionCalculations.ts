import type { HomeSort } from "@/features/settings/types"
import type { BillingCycle, CurrencyCode, Subscription } from "@/features/subscriptions/types"

const MILLIS_PER_DAY = 24 * 60 * 60 * 1000

export function toDate(value: string): Date {
  const [year, month, day] = value.split("-").map((part) => Number(part))
  return new Date(Date.UTC(year, month - 1, day))
}

export function formatDateOnly(date: Date): string {
  const year = date.getUTCFullYear()
  const month = String(date.getUTCMonth() + 1).padStart(2, "0")
  const day = String(date.getUTCDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function addByCycle(start: Date, cycle: BillingCycle, times: number): Date {
  const next = new Date(start)

  if (cycle === "weekly") {
    next.setUTCDate(next.getUTCDate() + times * 7)
    return next
  }

  if (cycle === "monthly") {
    next.setUTCMonth(next.getUTCMonth() + times)
    return next
  }

  if (cycle === "quarterly") {
    next.setUTCMonth(next.getUTCMonth() + times * 3)
    return next
  }

  if (cycle === "yearly") {
    next.setUTCFullYear(next.getUTCFullYear() + times)
    return next
  }

  next.setUTCMonth(next.getUTCMonth() + times)
  return next
}

export function getCycleLabel(cycle: BillingCycle): string {
  if (cycle === "weekly") return "按周订阅"
  if (cycle === "monthly") return "按月订阅"
  if (cycle === "quarterly") return "按季订阅"
  if (cycle === "yearly") return "按年订阅"
  return "自定义"
}

export function getCurrencySymbol(currency: CurrencyCode): string {
  if (currency === "USD") return "$"
  if (currency === "JPY") return "¥"
  if (currency === "EUR") return "€"
  if (currency === "HKD") return "HK$"
  return "¥"
}

export function formatPrice(value: number, currency: CurrencyCode): string {
  return `${getCurrencySymbol(currency)} ${value.toFixed(2)}`
}

export function getMonthlyCost(subscription: Subscription): number {
  if (subscription.billingCycle === "weekly") return subscription.price * 4
  if (subscription.billingCycle === "monthly") return subscription.price
  if (subscription.billingCycle === "quarterly") return subscription.price / 3
  if (subscription.billingCycle === "yearly") return subscription.price / 12
  return subscription.price
}

export function calculateMonthlyEstimate(subscriptions: Subscription[]): number {
  return subscriptions
    .filter((item) => item.status === "active")
    .reduce((sum, item) => sum + getMonthlyCost(item), 0)
}

export function calculateAccumulatedEstimate(subscriptions: Subscription[], now = new Date()): number {
  return subscriptions
    .filter((item) => item.status !== "cancelled")
    .reduce((sum, item) => {
      const start = toDate(item.startDate)
      const months = Math.max(
        1,
        (now.getUTCFullYear() - start.getUTCFullYear()) * 12 + (now.getUTCMonth() - start.getUTCMonth()) + 1,
      )
      return sum + getMonthlyCost(item) * months
    }, 0)
}

export function computeNextBillingDate(
  subscription: Subscription,
  fromDate = new Date(),
): string | null {
  if (!subscription.startDate) return null

  const start = toDate(subscription.startDate)
  const today = new Date(Date.UTC(fromDate.getUTCFullYear(), fromDate.getUTCMonth(), fromDate.getUTCDate()))

  if (start >= today) {
    return formatDateOnly(start)
  }

  let cursor = new Date(start)
  let index = 0

  while (cursor < today && index < 1200) {
    index += 1
    cursor = addByCycle(start, subscription.billingCycle, index)
  }

  if (subscription.endDate) {
    const end = toDate(subscription.endDate)
    if (cursor > end) return null
  }

  return formatDateOnly(cursor)
}

export function buildStatusText(subscription: Subscription, fromDate = new Date()): string {
  if (subscription.isCurrentPeriodPaid) {
    return "本月已扣费"
  }

  const next = computeNextBillingDate(subscription, fromDate)
  if (!next) return "--"

  const nextDate = toDate(next)
  const diffDays = Math.ceil((nextDate.getTime() - fromDate.getTime()) / MILLIS_PER_DAY)

  if (diffDays <= 0) return "今日扣费"

  if (subscription.billingCycle === "monthly") {
    return `每月${String(nextDate.getUTCDate())}日扣费`
  }

  if (subscription.billingCycle === "yearly") {
    return `每年${next.slice(5)}扣费`
  }

  return `${next}扣费`
}

export function sortSubscriptions(items: Subscription[], sort: HomeSort): Subscription[] {
  const cloned = [...items]

  if (sort === "amount-desc") {
    return cloned.sort((a, b) => b.price - a.price)
  }

  if (sort === "name-asc") {
    return cloned.sort((a, b) => a.name.localeCompare(b.name, "zh-CN"))
  }

  return cloned.sort((a, b) => {
    const dateA = computeNextBillingDate(a) ?? "9999-12-31"
    const dateB = computeNextBillingDate(b) ?? "9999-12-31"
    return dateA.localeCompare(dateB)
  })
}

export function buildBillingHistory(subscription: Subscription, count = 6) {
  const start = toDate(subscription.startDate)
  const today = new Date()
  const items: Array<{ date: string; cycle: string; highlight: boolean }> = []

  let index = 0
  while (items.length < count && index < 300) {
    const date = addByCycle(start, subscription.billingCycle, index)
    if (date <= today) {
      items.push({
        date: formatDateOnly(date),
        cycle: getCycleLabel(subscription.billingCycle),
        highlight: index === 0,
      })
    }
    index += 1
  }

  return items.reverse()
}
