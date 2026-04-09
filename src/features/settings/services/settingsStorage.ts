import { touchMeta } from "@/lib/storage/metaStorage"
import { STORAGE_KEYS } from "@/lib/storage/storageKeys"
import { nowIso, safeJsonParse } from "@/lib/storage/storageUtils"
import type { AppSettings, HomeSort, SettingsStore } from "@/features/settings/types"

export const SETTINGS_STORAGE_EVENT = "renewly:settings-changed"

const SETTINGS_VERSION = 1
const HOME_SORT_VALUES: HomeSort[] = ["amount-desc", "next-billing-asc", "name-asc"]
const THEME_VALUES: AppSettings["themeMode"][] = ["light", "dark", "system"]
const LANGUAGE_VALUES: AppSettings["language"][] = ["system", "zh-CN", "en-US"]
const CURRENCY_VALUES: AppSettings["primaryCurrency"][] = ["CNY", "USD", "JPY", "EUR", "HKD"]

export const DEFAULT_SETTINGS: AppSettings = {
  primaryCurrency: "CNY",
  themeMode: "system",
  language: "system",
  homeSort: "amount-desc",
  revenueCatId: "",
}

const DEFAULT_SETTINGS_STORE: SettingsStore = {
  version: SETTINGS_VERSION,
  updatedAt: "",
  settings: DEFAULT_SETTINGS,
}
let cachedRawSettings: string | null | undefined
let cachedSettingsStore: SettingsStore | undefined

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

function sanitizeSettings(input: unknown): AppSettings {
  if (!isObject(input)) return DEFAULT_SETTINGS

  const primaryCurrency = CURRENCY_VALUES.includes(input.primaryCurrency as AppSettings["primaryCurrency"])
    ? (input.primaryCurrency as AppSettings["primaryCurrency"])
    : DEFAULT_SETTINGS.primaryCurrency

  const themeMode = THEME_VALUES.includes(input.themeMode as AppSettings["themeMode"])
    ? (input.themeMode as AppSettings["themeMode"])
    : DEFAULT_SETTINGS.themeMode

  const language = LANGUAGE_VALUES.includes(input.language as AppSettings["language"])
    ? (input.language as AppSettings["language"])
    : DEFAULT_SETTINGS.language

  const homeSort = HOME_SORT_VALUES.includes(input.homeSort as HomeSort)
    ? (input.homeSort as HomeSort)
    : DEFAULT_SETTINGS.homeSort

  const revenueCatId = typeof input.revenueCatId === "string" ? input.revenueCatId : ""

  return {
    primaryCurrency,
    themeMode,
    language,
    homeSort,
    revenueCatId,
  }
}

function sanitizeStore(input: unknown): SettingsStore {
  if (!isObject(input)) return DEFAULT_SETTINGS_STORE

  return {
    version: typeof input.version === "number" ? input.version : SETTINGS_VERSION,
    updatedAt: typeof input.updatedAt === "string" ? input.updatedAt : "",
    settings: sanitizeSettings(input.settings),
  }
}

function writeStore(store: SettingsStore, emitEvent = true): SettingsStore {
  const withMeta: SettingsStore = {
    ...store,
    version: SETTINGS_VERSION,
    updatedAt: nowIso(),
  }

  try {
    const raw = JSON.stringify(withMeta)
    localStorage.setItem(STORAGE_KEYS.settings, raw)
    cachedRawSettings = raw
    cachedSettingsStore = withMeta
    touchMeta()
    if (emitEvent) {
      window.dispatchEvent(new Event(SETTINGS_STORAGE_EVENT))
    }
    return withMeta
  } catch {
    throw new Error("设置保存失败，请稍后重试")
  }
}

export function getStore(): SettingsStore {
  const raw = (() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.settings)
    } catch {
      return null
    }
  })()
  if (raw === cachedRawSettings && cachedSettingsStore) {
    return cachedSettingsStore
  }
  const parsed = safeJsonParse<unknown>(raw)

  if (!parsed) {
    return writeStore(DEFAULT_SETTINGS_STORE, false)
  }

  const sanitized = sanitizeStore(parsed)

  if (JSON.stringify(sanitized) !== JSON.stringify(parsed)) {
    return writeStore(sanitized, false)
  }

  cachedRawSettings = raw
  cachedSettingsStore = sanitized
  return sanitized
}

export function getSettings(): AppSettings {
  return getStore().settings
}

export function updateSettings(patch: Partial<AppSettings>): AppSettings {
  const current = getStore()
  const nextSettings = sanitizeSettings({
    ...current.settings,
    ...patch,
  })

  return writeStore({
    ...current,
    settings: nextSettings,
  }).settings
}

export function resetSettings(): AppSettings {
  return writeStore(DEFAULT_SETTINGS_STORE).settings
}
