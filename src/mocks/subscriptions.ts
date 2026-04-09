import type { Subscription } from "@/features/subscriptions/types"

export type MockSubscription = {
  id: string
  name: string
  icon: string
  iconBg: string
  category: string
  startedAt: string
  priceText: string
  statusText: string
  priceValue: number
  currency: "CNY" | "USD" | "JPY" | "EUR" | "HKD"
  billingCycle: "按周订阅" | "按月订阅" | "按季订阅" | "按年订阅"
  trialCycle: string
  startDate: string
  endDate: string
  reminder: string
  note: string
}

export type BillingHistoryItem = {
  id: string
  icon: string
  iconBg: string
  cycleText: string
  priceText: string
  dateText: string
  metaText: string
  highlight?: boolean
}

export const mockSubscriptions: MockSubscription[] = [
  {
    id: "1",
    name: "中国建设银行",
    icon: "🏦",
    iconBg: "#eaf2ff",
    category: "金融",
    startedAt: "2025.12.19开始订阅",
    priceText: "¥ 5,763.00",
    statusText: "每月19日扣费",
    priceValue: 5763,
    currency: "CNY",
    billingCycle: "按月订阅",
    trialCycle: "无试用周期",
    startDate: "2025-12-19",
    endDate: "--",
    reminder: "提前 3 天提醒",
    note: "家庭账单自动扣款",
  },
  {
    id: "2",
    name: "深圳地铁-官方APP",
    icon: "🚇",
    iconBg: "#e9f9ef",
    category: "交通",
    startedAt: "2025.12.07开始订阅",
    priceText: "¥ 200.00",
    statusText: "每月1日扣费",
    priceValue: 200,
    currency: "CNY",
    billingCycle: "按月订阅",
    trialCycle: "无试用周期",
    startDate: "2025-12-07",
    endDate: "--",
    reminder: "提前 1 天提醒",
    note: "通勤服务会员",
  },
  {
    id: "3",
    name: "ChatGPT",
    icon: "✳️",
    iconBg: "#f1f3f5",
    category: "效率工具",
    startedAt: "2025.12.12开始订阅",
    priceText: "$ 20.00",
    statusText: "每月12日扣费",
    priceValue: 20,
    currency: "USD",
    billingCycle: "按月订阅",
    trialCycle: "无试用周期",
    startDate: "2025-12-12",
    endDate: "--",
    reminder: "提前 3 天提醒",
    note: "用于内容和代码辅助",
  },
  {
    id: "4",
    name: "车月卡",
    icon: "🚘",
    iconBg: "#f4f1fb",
    category: "生活方式",
    startedAt: "2026.01.04开始订阅",
    priceText: "¥ 110.00",
    statusText: "本月已扣费",
    priceValue: 110,
    currency: "CNY",
    billingCycle: "按月订阅",
    trialCycle: "无试用周期",
    startDate: "2026-01-04",
    endDate: "--",
    reminder: "提前 3 天提醒",
    note: "停车月卡",
  },
  {
    id: "5",
    name: "中国移动（手机营业厅）",
    icon: "📶",
    iconBg: "#eff6ff",
    category: "生活方式",
    startedAt: "2026.01.01开始订阅",
    priceText: "¥ 109.00",
    statusText: "每月1日扣费",
    priceValue: 109,
    currency: "CNY",
    billingCycle: "按月订阅",
    trialCycle: "无试用周期",
    startDate: "2026-01-01",
    endDate: "--",
    reminder: "提前 1 天提醒",
    note: "通信套餐",
  },
  {
    id: "6",
    name: "京东 Plus",
    icon: "🛒",
    iconBg: "#fff2ee",
    category: "生活方式",
    startedAt: "2026.08.23开始订阅",
    priceText: "¥ 68.00",
    statusText: "2026.08.23开始订阅",
    priceValue: 68,
    currency: "CNY",
    billingCycle: "按年订阅",
    trialCycle: "7 天试用",
    startDate: "2026-08-23",
    endDate: "--",
    reminder: "提前 7 天提醒",
    note: "电商会员",
  },
  {
    id: "7",
    name: "Spotify",
    icon: "🎵",
    iconBg: "#ecfbf2",
    category: "影音娱乐",
    startedAt: "2026.02.12开始订阅",
    priceText: "$ 9.99",
    statusText: "每月12日扣费",
    priceValue: 9.99,
    currency: "USD",
    billingCycle: "按月订阅",
    trialCycle: "1 个月试用",
    startDate: "2026-02-12",
    endDate: "--",
    reminder: "提前 3 天提醒",
    note: "个人音乐订阅",
  },
  {
    id: "8",
    name: "YouTube Premium",
    icon: "▶️",
    iconBg: "#fff0f0",
    category: "影音娱乐",
    startedAt: "2026.03.02开始订阅",
    priceText: "$ 13.99",
    statusText: "每月2日扣费",
    priceValue: 13.99,
    currency: "USD",
    billingCycle: "按月订阅",
    trialCycle: "无试用周期",
    startDate: "2026-03-02",
    endDate: "--",
    reminder: "提前 3 天提醒",
    note: "视频会员",
  },
  {
    id: "9",
    name: "Disney+",
    icon: "✨",
    iconBg: "#eef3ff",
    category: "影音娱乐",
    startedAt: "2026.02.20开始订阅",
    priceText: "$ 10.99",
    statusText: "每月20日扣费",
    priceValue: 10.99,
    currency: "USD",
    billingCycle: "按月订阅",
    trialCycle: "无试用周期",
    startDate: "2026-02-20",
    endDate: "--",
    reminder: "提前 7 天提醒",
    note: "家庭影视",
  },
  {
    id: "10",
    name: "iCloud+",
    icon: "☁️",
    iconBg: "#eef7ff",
    category: "效率工具",
    startedAt: "2025.11.28开始订阅",
    priceText: "¥ 21.00",
    statusText: "每月28日扣费",
    priceValue: 21,
    currency: "CNY",
    billingCycle: "按月订阅",
    trialCycle: "无试用周期",
    startDate: "2025-11-28",
    endDate: "--",
    reminder: "当天提醒",
    note: "云存储升级",
  },
]

export const mockBillingHistoryById: Record<string, BillingHistoryItem[]> = {
  "1": [
    {
      id: "b1",
      icon: "🏦",
      iconBg: "#eaf2ff",
      cycleText: "按月订阅",
      priceText: "¥ 5,763.00",
      dateText: "2026-04-19",
      metaText: "每月19日扣费",
      highlight: true,
    },
    {
      id: "b2",
      icon: "🏦",
      iconBg: "#eaf2ff",
      cycleText: "按月订阅",
      priceText: "¥ 5,763.00",
      dateText: "2026-03-19",
      metaText: "已扣费",
    },
    {
      id: "b3",
      icon: "🏦",
      iconBg: "#eaf2ff",
      cycleText: "按月订阅",
      priceText: "¥ 5,763.00",
      dateText: "2026-02-19",
      metaText: "已扣费",
    },
    {
      id: "b4",
      icon: "🏦",
      iconBg: "#eaf2ff",
      cycleText: "按月订阅",
      priceText: "¥ 5,763.00",
      dateText: "2026-01-19",
      metaText: "已扣费",
    },
  ],
  "4": [
    {
      id: "m1",
      icon: "🚘",
      iconBg: "#f4f1fb",
      cycleText: "按月订阅",
      priceText: "¥ 110.00",
      dateText: "2026-04-04",
      metaText: "每月4日扣费",
      highlight: true,
    },
    {
      id: "m2",
      icon: "🚘",
      iconBg: "#f4f1fb",
      cycleText: "按月订阅",
      priceText: "¥ 110.00",
      dateText: "2026-03-04",
      metaText: "已扣费",
    },
    {
      id: "m3",
      icon: "🚘",
      iconBg: "#f4f1fb",
      cycleText: "按月订阅",
      priceText: "¥ 110.00",
      dateText: "2026-02-04",
      metaText: "已扣费",
    },
  ],
}

export const mockHomeSummary = {
  title: "本月预计花费",
  amount: "¥ 6,317.28",
  meta: "共订阅了 7 个项目，截止目前共花费 ¥ 25,451.13",
}

const cycleMap = {
  按周订阅: "weekly",
  按月订阅: "monthly",
  按季订阅: "quarterly",
  按年订阅: "yearly",
} as const

const reminderMap: Record<string, number | null> = {
  当天提醒: 0,
  "提前 1 天提醒": 1,
  "提前 3 天提醒": 3,
  "提前 7 天提醒": 7,
  "提前 15 天提醒": 15,
  "提前 30 天提醒": 30,
}

/**
 * 仅用于首次初始化本地存储的预置数据，不应在页面层直接作为实时数据源使用。
 */
export const presetSubscriptionsSeed: Subscription[] = mockSubscriptions.map((item) => {
  const now = new Date().toISOString()
  return {
    id: item.id,
    name: item.name,
    iconType: "preset",
    icon: item.icon,
    category: item.category as Subscription["category"],
    price: item.priceValue,
    currency: item.currency,
    billingCycle: cycleMap[item.billingCycle] ?? "monthly",
    trialCycle: item.trialCycle === "无试用周期" ? "none" : "1month",
    startDate: item.startDate,
    endDate: item.endDate === "--" ? null : item.endDate,
    reminderDays: reminderMap[item.reminder] ?? 3,
    note: item.note,
    source: "preset",
    status: "active",
    nextBillingDate: null,
    isCurrentPeriodPaid: item.statusText.includes("本月已扣费"),
    createdAt: now,
    updatedAt: now,
  }
})
