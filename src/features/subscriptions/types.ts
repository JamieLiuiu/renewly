export type SubscriptionCategory =
  | "热门"
  | "影音娱乐"
  | "效率工具"
  | "阅读学习"
  | "生活方式"
  | "社交"
  | "金融"
  | "交通"
  | "其他"

export type CurrencyCode = "CNY" | "USD" | "JPY" | "EUR" | "HKD"

export type BillingCycle = "weekly" | "monthly" | "quarterly" | "yearly" | "custom"

export type TrialCycle =
  | "none"
  | "3days"
  | "7days"
  | "14days"
  | "1month"
  | "3months"

export type IconType = "preset" | "upload" | "appstore"
export type SubscriptionStatus = "active" | "expired" | "cancelled"

export type Subscription = {
  id: string
  name: string
  iconType: IconType
  icon: string
  category: SubscriptionCategory
  price: number
  currency: CurrencyCode
  billingCycle: BillingCycle
  trialCycle?: TrialCycle | null
  startDate: string
  endDate?: string | null
  reminderDays: number | null
  note?: string
  source: "manual" | "preset"
  status: SubscriptionStatus
  nextBillingDate?: string | null
  isCurrentPeriodPaid?: boolean
  createdAt: string
  updatedAt: string
}

export type SubscriptionStore = {
  version: number
  updatedAt: string
  items: Subscription[]
}

export type SubscriptionInput = Omit<Subscription, "id" | "createdAt" | "updatedAt"> & {
  id?: string
}
