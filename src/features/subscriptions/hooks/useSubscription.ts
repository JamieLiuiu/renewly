import { useSyncExternalStore } from "react"

import { getById, SUBSCRIPTIONS_STORAGE_EVENT } from "@/features/subscriptions/services/subscriptionStorage"
import type { Subscription } from "@/features/subscriptions/types"

export function useSubscription(id: string) {
  const item = useSyncExternalStore<Subscription | null>(
    (onStoreChange) => {
      window.addEventListener(SUBSCRIPTIONS_STORAGE_EVENT, onStoreChange)
      return () => window.removeEventListener(SUBSCRIPTIONS_STORAGE_EVENT, onStoreChange)
    },
    () => getById(id),
    () => null,
  )

  return {
    item,
    notFound: item === null,
  }
}
