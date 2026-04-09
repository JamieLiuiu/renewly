export const STORAGE_KEYS = {
  subscriptions: "renewly.subscriptions",
  settings: "renewly.settings",
  meta: "renewly.meta",
} as const

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS]
