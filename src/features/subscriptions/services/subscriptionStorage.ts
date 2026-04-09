import { presetSubscriptionsSeed } from "@/mocks/subscriptions"
import { touchMeta } from "@/lib/storage/metaStorage"
import { STORAGE_KEYS } from "@/lib/storage/storageKeys"
import { clampNumber, generateEntityId, isDateString, nowIso, safeJsonParse } from "@/lib/storage/storageUtils"
import type {
  BillingCycle,
  CurrencyCode,
  Subscription,
  SubscriptionInput,
  SubscriptionStatus,
  SubscriptionStore,
} from "@/features/subscriptions/types"

export const SUBSCRIPTIONS_STORAGE_EVENT = "renewly:subscriptions-changed"

const SUBSCRIPTION_VERSION = 1
const BILLING_CYCLE_VALUES: BillingCycle[] = ["weekly", "monthly", "quarterly", "yearly", "custom"]
const STATUS_VALUES: SubscriptionStatus[] = ["active", "expired", "cancelled"]
const CURRENCY_VALUES: CurrencyCode[] = ["CNY", "USD", "JPY", "EUR", "HKD"]

const DEFAULT_SUBSCRIPTION_STORE: SubscriptionStore = {
  version: SUBSCRIPTION_VERSION,
  updatedAt: "",
  items: presetSubscriptionsSeed,
}
let cachedRawSubscriptions: string | null | undefined
let cachedSubscriptionStore: SubscriptionStore | undefined

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

function sanitizeSubscription(input: unknown): Subscription | null {
  if (!isObject(input)) return null

  if (typeof input.id !== "string" || input.id.trim() === "") return null
  if (typeof input.name !== "string" || input.name.trim() === "") return null

  const currency = CURRENCY_VALUES.includes(input.currency as CurrencyCode)
    ? (input.currency as CurrencyCode)
    : "CNY"

  const billingCycle = BILLING_CYCLE_VALUES.includes(input.billingCycle as BillingCycle)
    ? (input.billingCycle as BillingCycle)
    : "monthly"

  const status = STATUS_VALUES.includes(input.status as SubscriptionStatus)
    ? (input.status as SubscriptionStatus)
    : "active"

  const startDate = isDateString(input.startDate) ? input.startDate : null
  if (!startDate) return null

  const endDate = isDateString(input.endDate) ? input.endDate : null
  const nextBillingDate = isDateString(input.nextBillingDate) ? input.nextBillingDate : null

  return {
    id: input.id,
    name: input.name.trim(),
    iconType:
      input.iconType === "upload" || input.iconType === "appstore" || input.iconType === "preset"
        ? input.iconType
        : "preset",
    icon: typeof input.icon === "string" ? input.icon : "📦",
    category: (typeof input.category === "string" ? input.category : "其他") as Subscription["category"],
    price: clampNumber(input.price, 0),
    currency,
    billingCycle,
    trialCycle:
      input.trialCycle === "none" ||
      input.trialCycle === "3days" ||
      input.trialCycle === "7days" ||
      input.trialCycle === "14days" ||
      input.trialCycle === "1month" ||
      input.trialCycle === "3months"
        ? input.trialCycle
        : null,
    startDate,
    endDate,
    reminderDays: typeof input.reminderDays === "number" ? input.reminderDays : null,
    note: typeof input.note === "string" ? input.note : "",
    source: input.source === "manual" ? "manual" : "preset",
    status,
    nextBillingDate,
    isCurrentPeriodPaid: typeof input.isCurrentPeriodPaid === "boolean" ? input.isCurrentPeriodPaid : false,
    createdAt: typeof input.createdAt === "string" ? input.createdAt : nowIso(),
    updatedAt: typeof input.updatedAt === "string" ? input.updatedAt : nowIso(),
  }
}

function sanitizeStore(input: unknown): SubscriptionStore {
  if (!isObject(input)) return DEFAULT_SUBSCRIPTION_STORE

  const itemsRaw = Array.isArray(input.items) ? input.items : []
  const items = itemsRaw
    .map((item) => sanitizeSubscription(item))
    .filter((item): item is Subscription => item !== null)

  return {
    version: typeof input.version === "number" ? input.version : SUBSCRIPTION_VERSION,
    updatedAt: typeof input.updatedAt === "string" ? input.updatedAt : "",
    items,
  }
}

function writeStore(store: SubscriptionStore, emitEvent = true): SubscriptionStore {
  const withMeta: SubscriptionStore = {
    ...store,
    version: SUBSCRIPTION_VERSION,
    updatedAt: nowIso(),
  }

  try {
    const raw = JSON.stringify(withMeta)
    localStorage.setItem(STORAGE_KEYS.subscriptions, raw)
    cachedRawSubscriptions = raw
    cachedSubscriptionStore = withMeta
    touchMeta()
    if (emitEvent) {
      window.dispatchEvent(new Event(SUBSCRIPTIONS_STORAGE_EVENT))
    }
  } catch {
    // Keep non-persistent fallback behavior when storage is unavailable.
  }

  return withMeta
}

function createFromInput(payload: SubscriptionInput): Subscription {
  const now = nowIso()

  return {
    id: payload.id ?? generateEntityId("sub"),
    name: payload.name.trim(),
    iconType: payload.iconType,
    icon: payload.icon,
    category: payload.category,
    price: clampNumber(payload.price, 0),
    currency: payload.currency,
    billingCycle: payload.billingCycle,
    trialCycle: payload.trialCycle ?? null,
    startDate: payload.startDate,
    endDate: payload.endDate ?? null,
    reminderDays: typeof payload.reminderDays === "number" ? payload.reminderDays : null,
    note: payload.note ?? "",
    source: payload.source,
    status: payload.status ?? "active",
    nextBillingDate: payload.nextBillingDate ?? null,
    isCurrentPeriodPaid: payload.isCurrentPeriodPaid ?? false,
    createdAt: now,
    updatedAt: now,
  }
}

export function getStore(): SubscriptionStore {
  const raw = (() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.subscriptions)
    } catch {
      return null
    }
  })()
  if (raw === cachedRawSubscriptions && cachedSubscriptionStore) {
    return cachedSubscriptionStore
  }
  const parsed = safeJsonParse<unknown>(raw)

  if (!parsed) {
    return writeStore(DEFAULT_SUBSCRIPTION_STORE, false)
  }

  const sanitized = sanitizeStore(parsed)

  if (JSON.stringify(sanitized) !== JSON.stringify(parsed)) {
    return writeStore(sanitized, false)
  }

  cachedRawSubscriptions = raw
  cachedSubscriptionStore = sanitized
  return sanitized
}

export function getAll(): Subscription[] {
  return getStore().items
}

export function getById(id: string): Subscription | null {
  return getAll().find((item) => item.id === id) ?? null
}

export function create(payload: SubscriptionInput): Subscription {
  const store = getStore()
  const created = createFromInput(payload)
  writeStore({
    ...store,
    items: [created, ...store.items],
  })

  return created
}

export function update(id: string, patch: Partial<Subscription>): Subscription | null {
  const store = getStore()
  const existing = store.items.find((item) => item.id === id)

  if (!existing) return null

  const updated: Subscription = {
    ...existing,
    ...patch,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: nowIso(),
  }

  const sanitized = sanitizeSubscription(updated)
  if (!sanitized) return null

  writeStore({
    ...store,
    items: store.items.map((item) => (item.id === id ? sanitized : item)),
  })

  return sanitized
}

export function remove(id: string): boolean {
  const store = getStore()
  const next = store.items.filter((item) => item.id !== id)

  if (next.length === store.items.length) return false

  writeStore({
    ...store,
    items: next,
  })

  return true
}

export function replaceAll(items: Subscription[]): Subscription[] {
  const sanitized = items
    .map((item) => sanitizeSubscription(item))
    .filter((item): item is Subscription => item !== null)

  writeStore({
    ...getStore(),
    items: sanitized,
  })

  return sanitized
}

export function clear(): void {
  writeStore({
    version: SUBSCRIPTION_VERSION,
    updatedAt: "",
    items: [],
  })
}
