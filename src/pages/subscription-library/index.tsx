import { Search, X } from "lucide-react"
import { useMemo, useState } from "react"

import { navigate } from "@/app/navigation"
import { IconButton } from "@/components/common/IconButton"
import { EmptyStateCard } from "@/components/feedback/EmptyStateCard"
import { MobileHeader } from "@/components/layout/MobileHeader"
import { PageShell } from "@/components/layout/PageShell"
import { useCreateSubscription } from "@/features/subscriptions/hooks/useCreateSubscription"
import type { SubscriptionCategory } from "@/features/subscriptions/types"
import { presetCategories, presetProducts, type PresetCategory } from "@/mocks/presets"

export function SubscriptionLibraryPage() {
  const { createSubscription } = useCreateSubscription()
  const [activeCategory, setActiveCategory] = useState<PresetCategory>("全部")
  const [keyword, setKeyword] = useState("")

  const visibleProducts = useMemo(() => {
    const byCategory = activeCategory === "全部"
      ? presetProducts
      : presetProducts.filter((item) => item.category === activeCategory || item.category === "热门")

    const query = keyword.trim().toLowerCase()
    if (!query) return byCategory

    return byCategory.filter((item) => item.name.toLowerCase().includes(query))
  }, [activeCategory, keyword])

  const toSubscriptionCategory = (category: PresetCategory): SubscriptionCategory => {
    if (category === "影音娱乐") return "影音娱乐"
    if (category === "效率&工具") return "效率工具"
    if (category === "阅读&学习") return "阅读学习"
    if (category === "社交") return "社交"
    return "生活方式"
  }

  return (
    <PageShell background="neutral">
      <MobileHeader
        leftAction={<IconButton ariaLabel="关闭" icon={<X />} onClick={() => navigate("/")} />}
        rightAction={(
          <button
            type="button"
            onClick={() => navigate("/subscriptions/new")}
            className="inline-flex h-[46px] items-center rounded-full bg-[var(--bg-soft)] px-[var(--space-4)] text-[15px] font-bold text-[var(--text-primary)]"
          >
            自定义
          </button>
        )}
      />

      <div className="space-y-[var(--space-4)]">
        <div className="hide-scrollbar -mx-[var(--page-padding-x)] overflow-x-auto px-[var(--page-padding-x)]">
          <div className="flex min-w-max items-center gap-[var(--space-4)] border-b border-[var(--border-lighter)] pb-[var(--space-2)]">
            {presetCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={"relative pb-[var(--space-2)] text-[17px] font-bold " +
                  (activeCategory === category
                    ? "text-[var(--text-primary)] after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[3px] after:rounded-full after:bg-[var(--accent-lime)]"
                    : "text-[var(--text-secondary)]")}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <label className="flex h-[52px] items-center gap-[var(--space-3)] rounded-[22px] border border-[var(--border-soft)] bg-[var(--bg-soft)] px-[var(--space-4)]">
          <Search className="h-5 w-5 text-[var(--text-muted)]" />
          <input
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="输入产品名称以搜索你的订阅服务"
            className="w-full bg-transparent text-[16px] font-medium text-[var(--text-primary)] outline-none"
          />
        </label>

        {visibleProducts.length === 0 ? (
          <EmptyStateCard
            title="未找到匹配订阅"
            description="试试更短的关键词，或点击右上角使用自定义创建"
            actionText="清空搜索"
            onAction={() => setKeyword("")}
          />
        ) : (
          <div className="space-y-[var(--space-3)]">
            {visibleProducts.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-[52px_1fr_40px] items-center gap-[var(--space-3)] rounded-[20px] border border-[var(--border-lighter)] bg-[var(--bg-card)] px-[var(--space-3)] py-[var(--space-3)]"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-[14px] text-[22px]"
                  style={{ backgroundColor: item.iconBg }}
                >
                  {item.icon}
                </div>
                <p className="m-0 text-[21px] font-[700] text-[var(--text-primary)]">{item.name}</p>
                <button
                  type="button"
                  onClick={() => {
                    const created = createSubscription({
                      name: item.name,
                      iconType: "preset",
                      icon: item.icon,
                      category: toSubscriptionCategory(item.category),
                      price: 0,
                      currency: "CNY",
                      billingCycle: "monthly",
                      trialCycle: "none",
                      startDate: new Date().toISOString().slice(0, 10),
                      endDate: null,
                      reminderDays: 3,
                      note: "",
                      source: "preset",
                      status: "active",
                      nextBillingDate: null,
                      isCurrentPeriodPaid: false,
                    })

                    navigate("/subscriptions/" + created.id + "/edit")
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-soft)] text-[20px] font-bold text-[var(--text-primary)]"
                >
                  +
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageShell>
  )
}
