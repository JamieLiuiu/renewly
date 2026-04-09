import { useState } from "react"

import { create } from "@/features/subscriptions/services/subscriptionStorage"
import type { Subscription, SubscriptionInput } from "@/features/subscriptions/types"

export function useCreateSubscription() {
  const [saving, setSaving] = useState(false)

  const createSubscription = (payload: SubscriptionInput): Subscription => {
    setSaving(true)
    try {
      return create(payload)
    } finally {
      setSaving(false)
    }
  }

  return {
    saving,
    createSubscription,
  }
}
