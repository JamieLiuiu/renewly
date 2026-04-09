export type SettingItem = {
  id: string
  title: string
  icon: string
  iconBg: string
  value: string
}

export const mockSettingsItems: SettingItem[] = [
  {
    id: "icloud",
    title: "iCloud",
    icon: "☁️",
    iconBg: "#eaf1ff",
    value: "已于 2 分钟前同步",
  },
  {
    id: "currency",
    title: "主币种设置",
    icon: "💲",
    iconBg: "#f1ebff",
    value: "人民币(CNY)",
  },
  {
    id: "password",
    title: "密码管理",
    icon: "🔐",
    iconBg: "#fceeff",
    value: "",
  },
  {
    id: "theme",
    title: "主题模式",
    icon: "🍀",
    iconBg: "#eef9eb",
    value: "跟随系统",
  },
  {
    id: "language",
    title: "语言设置",
    icon: "🔤",
    iconBg: "#ebf8ff",
    value: "跟随系统",
  },
  {
    id: "sort",
    title: "首页排序",
    icon: "⚡",
    iconBg: "#f7edff",
    value: "按支付金额排序（由大至小）",
  },
  {
    id: "revenuecat",
    title: "RevenueCat ID",
    icon: "🪪",
    iconBg: "#edf2ff",
    value: "",
  },
  {
    id: "feedback",
    title: "意见反馈",
    icon: "✉️",
    iconBg: "#fff2ea",
    value: "",
  },
]
