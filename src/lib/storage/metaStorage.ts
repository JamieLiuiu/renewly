import { STORAGE_KEYS } from "@/lib/storage/storageKeys"
import { nowIso, safeJsonParse } from "@/lib/storage/storageUtils"
import type { StorageMeta } from "@/types"

const META_VERSION = 1

const DEFAULT_META: StorageMeta = {
  version: META_VERSION,
  updatedAt: "",
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

function sanitizeMeta(input: unknown): StorageMeta {
  if (!isObject(input)) return DEFAULT_META

  return {
    version: typeof input.version === "number" ? input.version : META_VERSION,
    updatedAt: typeof input.updatedAt === "string" ? input.updatedAt : "",
  }
}

export function getMeta(): StorageMeta {
  const raw = (() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.meta)
    } catch {
      return null
    }
  })()

  const parsed = safeJsonParse<unknown>(raw)
  if (!parsed) return setMeta({})

  const sanitized = sanitizeMeta(parsed)
  if (JSON.stringify(parsed) !== JSON.stringify(sanitized)) {
    return setMeta(sanitized)
  }

  return sanitized
}

export function setMeta(patch: Partial<StorageMeta>): StorageMeta {
  const raw = (() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.meta)
    } catch {
      return null
    }
  })()
  const current = sanitizeMeta(safeJsonParse<unknown>(raw))
  const next: StorageMeta = {
    ...current,
    ...patch,
    version: META_VERSION,
    updatedAt: nowIso(),
  }

  try {
    localStorage.setItem(STORAGE_KEYS.meta, JSON.stringify(next))
  } catch {
    // Keep app usable even if storage is unavailable.
  }
  return next
}

export function touchMeta(): StorageMeta {
  return setMeta({})
}
