import { buildStatusText, computeNextBillingDate, formatPrice } from "@/features/subscriptions/utils/subscriptionCalculations"
import type { Subscription } from "@/features/subscriptions/types"

export type HomeListItemView = {
  id: string
  icon: string
  iconBg: string
  name: string
  subtitle: string
  priceText: string
  metaText: string
  metaHighlight: boolean
}

const CATEGORY_ICON_BG: Record<string, string> = {
  金融: "#eaf2ff",
  交通: "#e9f9ef",
  效率工具: "#eef7ff",
  影音娱乐: "#eef3ff",
  生活方式: "#fff2ee",
  阅读学习: "#f6f1ff",
  社交: "#f2f4f8",
  热门: "#ecfbf2",
  其他: "#f1f3f5",
}

export function mapSubscriptionToHomeView(subscription: Subscription): HomeListItemView {
  return {
    id: subscription.id,
    icon: subscription.icon,
    iconBg: CATEGORY_ICON_BG[subscription.category] ?? CATEGORY_ICON_BG["其他"],
    name: subscription.name,
    subtitle: `${subscription.startDate.replace(/-/g, ".")}开始订阅`,
    priceText: formatPrice(subscription.price, subscription.currency),
    metaText: buildStatusText({
      ...subscription,
      nextBillingDate: computeNextBillingDate(subscription),
    }),
    metaHighlight: Boolean(subscription.isCurrentPeriodPaid),
  }
}
