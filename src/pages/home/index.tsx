import { Plus } from "lucide-react"

import { navigate } from "@/app/navigation"
import { SummaryBannerCard } from "@/components/cards/SummaryBannerCard"
import { SubscriptionListItem } from "@/components/cards/SubscriptionListItem"
import { IconButton } from "@/components/common/IconButton"
import { EmptyStateCard } from "@/components/feedback/EmptyStateCard"
import { MobileHeader } from "@/components/layout/MobileHeader"
import { PageShell } from "@/components/layout/PageShell"
import { BottomTabBar } from "@/components/navigation/BottomTabBar"
import { useSettings } from "@/features/settings/hooks/useSettings"
import { useSubscriptions } from "@/features/subscriptions/hooks/useSubscriptions"
import { mapSubscriptionToHomeView } from "@/features/subscriptions/utils/subscriptionMapper"
import {
  calculateAccumulatedEstimate,
  calculateMonthlyEstimate,
  formatPrice,
} from "@/features/subscriptions/utils/subscriptionCalculations"

export function HomePage() {
  const { settings } = useSettings()
  const { items, isEmpty } = useSubscriptions(settings.homeSort)

  const monthlyEstimate = calculateMonthlyEstimate(items)
  const accumulated = calculateAccumulatedEstimate(items)

  return (
    <PageShell background="home" withTabBar>
      <MobileHeader
        title="Pandora"
        rightAction={<IconButton ariaLabel="新增订阅" icon={<Plus />} onClick={() => navigate("/subscriptions/library")} />}
      />

      <div className="space-y-[var(--section-gap)]">
        <SummaryBannerCard
          title="本月预计花费"
          amount={formatPrice(monthlyEstimate, settings.primaryCurrency)}
          meta={`共订阅了 ${items.length} 个项目，截止目前共花费 ${formatPrice(accumulated, settings.primaryCurrency)}`}
        />

        {isEmpty ? (
          <EmptyStateCard
            title="暂无订阅数据"
            description="点击右上角加号创建你的第一条订阅"
            actionText="去新增"
            onAction={() => navigate("/subscriptions/library")}
          />
        ) : (
          <div className="space-y-[var(--space-3)]">
            {items.map((subscription) => {
              const view = mapSubscriptionToHomeView(subscription)

              return (
                <SubscriptionListItem
                  key={view.id}
                  icon={view.icon}
                  iconBg={view.iconBg}
                  name={view.name}
                  subtitle={view.subtitle}
                  priceText={view.priceText}
                  metaText={view.metaText}
                  metaHighlight={view.metaHighlight}
                  onClick={() => navigate(`/subscriptions/${view.id}`)}
                />
              )
            })}
          </div>
        )}
      </div>

      <BottomTabBar
        active="home"
        onChange={(tab) => {
          if (tab === "home") navigate("/")
          if (tab === "stats") navigate("/stats")
          if (tab === "settings") navigate("/settings")
        }}
      />
    </PageShell>
  )
}
