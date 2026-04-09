import { useState } from "react"

import { navigate } from "@/app/navigation"
import { SectionCard } from "@/components/cards/SectionCard"
import { StatBarChart } from "@/components/charts/StatBarChart"
import { StatDonutChart } from "@/components/charts/StatDonutChart"
import { TimeRangeSegmentedControl } from "@/components/charts/TimeRangeSegmentedControl"
import { EmptyStateCard } from "@/components/feedback/EmptyStateCard"
import { MobileHeader } from "@/components/layout/MobileHeader"
import { PageShell } from "@/components/layout/PageShell"
import { BottomTabBar } from "@/components/navigation/BottomTabBar"
import { useSettings } from "@/features/settings/hooks/useSettings"
import { useStats } from "@/features/stats/hooks/useStats"
import type { StatsRange } from "@/features/stats/types"
import { formatPrice } from "@/features/subscriptions/utils/subscriptionCalculations"

export function StatsPage() {
  const [range, setRange] = useState<StatsRange>("month")
  const { settings } = useSettings()
  const stats = useStats(range)

  const hasData = stats.totalAmount > 0 && stats.categories.length > 0

  return (
    <PageShell background="stats" withTabBar>
      <MobileHeader title="统计" />

      <div className="space-y-[var(--section-gap)]">
        <TimeRangeSegmentedControl value={range} onChange={(next) => setRange(next)} />

        {!hasData ? (
          <EmptyStateCard
            title="暂无统计数据"
            description="先添加至少一条有效订阅，统计信息会自动生成"
            actionText="去新增"
            onAction={() => navigate("/subscriptions/library")}
          />
        ) : (
          <>
            <SectionCard>
              <div className="relative mx-auto mb-[var(--space-4)] flex w-[228px] items-center justify-center">
                <StatDonutChart
                  slices={stats.categories.map((item) => ({
                    label: item.category,
                    percent: item.percent,
                    color: item.color,
                  }))}
                />
                <div className="absolute text-center">
                  <p className="m-0 text-[40px] leading-[1] font-[800] tracking-[-0.02em] text-[var(--text-primary)]">
                    {stats.totalText}
                  </p>
                  <p className="mt-2 text-[14px] font-semibold text-[var(--text-secondary)]">{stats.subtitle}</p>
                </div>
              </div>

              <div className="space-y-[var(--space-3)]">
                {stats.categories.map((slice) => (
                  <div key={slice.category} className="grid grid-cols-[auto_1fr_auto] items-center gap-[var(--space-3)]">
                    <span className="h-4 w-4 rounded-[4px]" style={{ backgroundColor: slice.color }} />
                    <div>
                      <p className="m-0 text-[16px] font-bold text-[var(--text-primary)]">
                        {slice.category} {slice.percent}%
                      </p>
                      <div className="mt-1 h-[4px] rounded-full bg-[var(--chart-track)]">
                        <div className="h-full rounded-full" style={{ width: slice.percent + "%", backgroundColor: slice.color }} />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="m-0 text-[16px] font-bold text-[var(--text-primary)]">
                        {formatPrice(slice.amount, settings.primaryCurrency)}
                      </p>
                      <p className="mt-1 text-[12px] font-semibold text-[var(--text-secondary)]">
                        共订阅{slice.count}个项目
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard>
              <StatBarChart items={stats.barSeries} />
            </SectionCard>
          </>
        )}
      </div>

      <BottomTabBar
        active="stats"
        onChange={(tab) => {
          if (tab === "home") navigate("/")
          if (tab === "stats") navigate("/stats")
          if (tab === "settings") navigate("/settings")
        }}
      />
    </PageShell>
  )
}
