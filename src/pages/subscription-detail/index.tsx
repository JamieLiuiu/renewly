import { ArrowLeft, Pencil } from "lucide-react"

import { navigate } from "@/app/navigation"
import { SectionCard } from "@/components/cards/SectionCard"
import { SubscriptionListItem } from "@/components/cards/SubscriptionListItem"
import { HeroIcon } from "@/components/common/HeroIcon"
import { IconButton } from "@/components/common/IconButton"
import { EmptyStateCard } from "@/components/feedback/EmptyStateCard"
import { InfoRow } from "@/components/common/InfoRow"
import { MobileHeader } from "@/components/layout/MobileHeader"
import { PageShell } from "@/components/layout/PageShell"
import { useSubscription } from "@/features/subscriptions/hooks/useSubscription"
import {
  buildBillingHistory,
  formatPrice,
  getCycleLabel,
} from "@/features/subscriptions/utils/subscriptionCalculations"

export function SubscriptionDetailPage({ subscriptionId }: { subscriptionId: string }) {
  const { item } = useSubscription(subscriptionId)

  if (!item) {
    return (
      <PageShell background="neutral">
        <MobileHeader leftAction={<IconButton ariaLabel="返回" icon={<ArrowLeft />} onClick={() => navigate("/")} />} />
        <EmptyStateCard
          title="订阅不存在"
          description="该订阅可能已被删除或链接无效"
          actionText="返回首页"
          onAction={() => navigate("/")}
        />
      </PageShell>
    )
  }

  const histories = buildBillingHistory(item, 5)

  return (
    <PageShell background="neutral">
      <MobileHeader
        leftAction={<IconButton ariaLabel="返回" icon={<ArrowLeft />} onClick={() => navigate("/")} />}
        rightAction={<IconButton ariaLabel="编辑" icon={<Pencil />} onClick={() => navigate("/subscriptions/" + item.id + "/edit")} />}
      />

      <div className="space-y-[var(--section-gap)]">
        <HeroIcon icon={item.icon} name={item.name} />

        <SectionCard>
          <InfoRow label="价格" value={formatPrice(item.price, item.currency)} />
          <InfoRow label="订阅周期" value={getCycleLabel(item.billingCycle)} />
          <InfoRow label="开始订阅时间" value={item.startDate} />
          <InfoRow label="结束订阅时间" value={item.endDate ?? "--"} />
        </SectionCard>

        <SectionCard className="space-y-[var(--space-3)]">
          {histories.map((history, index) => (
            <SubscriptionListItem
              key={history.date + String(index)}
              icon={item.icon}
              name={history.cycle}
              subtitle={history.date}
              priceText={formatPrice(item.price, item.currency)}
              metaText={history.highlight ? "本期扣费" : "已扣费"}
              metaHighlight={history.highlight}
              compact
            />
          ))}
        </SectionCard>
      </div>
    </PageShell>
  )
}
