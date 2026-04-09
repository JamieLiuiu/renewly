import type { CurrencyCode } from "@/features/subscriptions/types"

export type ThemeMode = "light" | "dark" | "system"
export type Language = "system" | "zh-CN" | "en-US"
export type HomeSort = "amount-desc" | "next-billing-asc" | "name-asc"

export type AppSettings = {
  primaryCurrency: CurrencyCode
  themeMode: ThemeMode
  language: Language
  homeSort: HomeSort
  revenueCatId: string
}

export type SettingsStore = {
  version: number
  updatedAt: string
  settings: AppSettings
}
