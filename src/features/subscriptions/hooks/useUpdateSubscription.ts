import { useState } from "react"

import { update } from "@/features/subscriptions/services/subscriptionStorage"
import type { Subscription } from "@/features/subscriptions/types"

export function useUpdateSubscription() {
  const [saving, setSaving] = useState(false)

  const updateSubscription = (id: string, patch: Partial<Subscription>) => {
    setSaving(true)
    try {
      return update(id, patch)
    } finally {
      setSaving(false)
    }
  }

  return {
    saving,
    updateSubscription,
  }
}
