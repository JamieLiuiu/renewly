import { useCallback, useReducer, useState, useSyncExternalStore } from "react"

import {
  getSettings,
  SETTINGS_STORAGE_EVENT,
  updateSettings,
} from "@/features/settings/services/settingsStorage"
import type { AppSettings } from "@/features/settings/types"

export function useSettings() {
  const [, forceReload] = useReducer((value: number) => value + 1, 0)
  const [updateError, setUpdateError] = useState<string | null>(null)

  const settings = useSyncExternalStore<AppSettings>(
    (onStoreChange) => {
      window.addEventListener(SETTINGS_STORAGE_EVENT, onStoreChange)
      return () => window.removeEventListener(SETTINGS_STORAGE_EVENT, onStoreChange)
    },
    () => getSettings(),
    () => getSettings(),
  )

  const reload = useCallback(() => {
    forceReload()
  }, [])

  const clearUpdateError = useCallback(() => {
    setUpdateError(null)
  }, [])

  const patchSettings = useCallback((patch: Partial<AppSettings>) => {
    try {
      const next = updateSettings(patch)
      setUpdateError(null)
      return next
    } catch (error) {
      const message = error instanceof Error ? error.message : "设置保存失败"
      setUpdateError(message)
      return null
    }
  }, [])

  return {
    settings,
    patchSettings,
    reload,
    updateError,
    clearUpdateError,
  }
}
