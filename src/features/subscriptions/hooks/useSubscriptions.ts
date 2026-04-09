import { useCallback, useMemo, useReducer, useSyncExternalStore } from "react"

import { getAll, SUBSCRIPTIONS_STORAGE_EVENT } from "@/features/subscriptions/services/subscriptionStorage"
import { sortSubscriptions } from "@/features/subscriptions/utils/subscriptionCalculations"
import type { HomeSort } from "@/features/settings/types"
import type { Subscription } from "@/features/subscriptions/types"

export function useSubscriptions(sortBy: HomeSort = "amount-desc") {
  const [, forceReload] = useReducer((value: number) => value + 1, 0)

  const items = useSyncExternalStore<Subscription[]>(
    (onStoreChange) => {
      window.addEventListener(SUBSCRIPTIONS_STORAGE_EVENT, onStoreChange)
      return () => window.removeEventListener(SUBSCRIPTIONS_STORAGE_EVENT, onStoreChange)
    },
    () => getAll(),
    () => [],
  )

  const reload = useCallback(() => {
    forceReload()
  }, [])

  const sortedItems = useMemo(() => sortSubscriptions(items, sortBy), [items, sortBy])

  return {
    items: sortedItems,
    reload,
    isEmpty: sortedItems.length === 0,
  }
}
