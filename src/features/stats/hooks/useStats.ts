import { useMemo } from "react"

import { useSettings } from "@/features/settings/hooks/useSettings"
import { useSubscriptions } from "@/features/subscriptions/hooks/useSubscriptions"
import { buildStatsResult } from "@/features/stats/utils/statsCalculations"
import type { StatsRange } from "@/features/stats/types"

export function useStats(range: StatsRange) {
  const { settings } = useSettings()
  const { items } = useSubscriptions(settings.homeSort)

  return useMemo(() => buildStatsResult(items, settings, range), [items, settings, range])
}
