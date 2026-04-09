import { useState } from "react"

import { remove } from "@/features/subscriptions/services/subscriptionStorage"

export function useDeleteSubscription() {
  const [deleting, setDeleting] = useState(false)

  const deleteSubscription = (id: string) => {
    setDeleting(true)
    try {
      return remove(id)
    } finally {
      setDeleting(false)
    }
  }

  return {
    deleting,
    deleteSubscription,
  }
}
