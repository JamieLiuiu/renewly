import { ChevronRight } from "lucide-react"
import { useMemo, useState } from "react"

import { navigate } from "@/app/navigation"
import { InlineNotice } from "@/components/feedback/InlineNotice"
import { MobileHeader } from "@/components/layout/MobileHeader"
import { PageShell } from "@/components/layout/PageShell"
import { BottomTabBar } from "@/components/navigation/BottomTabBar"
import { BaseSheet } from "@/components/sheets/BaseSheet"
import { useSettings } from "@/features/settings/hooks/useSettings"
import type { HomeSort } from "@/features/settings/types"
import { mockSettingsItems } from "@/mocks/settings"

const CURRENCY_OPTIONS = ["CNY", "USD", "JPY", "EUR", "HKD"] as const
const SORT_OPTIONS: Array<{ label: string; value: HomeSort }> = [
  { label: "按支付金额排序（由大至小）", value: "amount-desc" },
  { label: "按下次扣费时间", value: "next-billing-asc" },
  { label: "按名称排序", value: "name-asc" },
]

export function SettingsPage() {
  const { settings, patchSettings, updateError, clearUpdateError } = useSettings()

  const [currencySheetOpen, setCurrencySheetOpen] = useState(false)
  const [sortSheetOpen, setSortSheetOpen] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  const items = useMemo(() => {
    return mockSettingsItems.map((item) => {
      if (item.id === "currency") {
        return {
          ...item,
          value: settings.primaryCurrency,
        }
      }

      if (item.id === "sort") {
        const label = SORT_OPTIONS.find((option) => option.value === settings.homeSort)?.label ?? item.value
        return {
          ...item,
          value: label,
        }
      }

      return item
    })
  }, [settings.homeSort, settings.primaryCurrency])

  const handleCurrencyChange = (option: (typeof CURRENCY_OPTIONS)[number]) => {
    const result = patchSettings({ primaryCurrency: option })
    if (result) {
      clearUpdateError()
      setSuccessMessage("主币种已更新")
      setCurrencySheetOpen(false)
    }
  }

  const handleSortChange = (value: HomeSort) => {
    const result = patchSettings({ homeSort: value })
    if (result) {
      clearUpdateError()
      setSuccessMessage("首页排序已更新")
      setSortSheetOpen(false)
    }
  }

  return (
    <PageShell background="settings" withTabBar>
      <MobileHeader title="设置" />

      <div className="space-y-[var(--space-3)]">
        {updateError ? <InlineNotice type="error" message={updateError} /> : null}
        {successMessage ? <InlineNotice type="success" message={successMessage} /> : null}

        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSuccessMessage("")
              if (item.id === "currency") setCurrencySheetOpen(true)
              if (item.id === "sort") setSortSheetOpen(true)
            }}
            className="grid w-full grid-cols-[44px_1fr_auto_20px] items-center gap-[var(--space-3)] rounded-[20px] border border-[var(--border-lighter)] bg-[var(--bg-card)] px-[var(--space-4)] py-[var(--space-4)] text-left"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-[12px] text-[18px]"
              style={{ backgroundColor: item.iconBg }}
            >
              {item.icon}
            </span>
            <span className="truncate text-[18px] font-[700] text-[var(--text-primary)]">{item.title}</span>
            <span className="truncate text-[14px] font-semibold text-[var(--text-secondary)]">{item.value}</span>
            <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" />
          </button>
        ))}
      </div>

      <BottomTabBar
        active="settings"
        onChange={(tab) => {
          if (tab === "home") navigate("/")
          if (tab === "stats") navigate("/stats")
          if (tab === "settings") navigate("/settings")
        }}
      />

      <BaseSheet open={currencySheetOpen} onOpenChange={setCurrencySheetOpen} title="主币种设置">
        <div className="space-y-[var(--space-3)]">
          {CURRENCY_OPTIONS.map((option) => {
            const active = settings.primaryCurrency === option

            return (
              <button
                key={option}
                type="button"
                onClick={() => handleCurrencyChange(option)}
                className="flex h-12 w-full items-center justify-between rounded-[14px] border border-[var(--border-soft)] px-[var(--space-4)] text-[16px] font-semibold text-[var(--text-primary)]"
                style={{ backgroundColor: active ? "var(--sheet-option-active-bg)" : "var(--sheet-option-bg)" }}
              >
                <span>{option}</span>
                <span>{active ? "✓" : ""}</span>
              </button>
            )
          })}
        </div>
      </BaseSheet>

      <BaseSheet open={sortSheetOpen} onOpenChange={setSortSheetOpen} title="首页排序">
        <div className="space-y-[var(--space-3)]">
          {SORT_OPTIONS.map((option) => {
            const active = settings.homeSort === option.value

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSortChange(option.value)}
                className="flex h-12 w-full items-center justify-between rounded-[14px] border border-[var(--border-soft)] px-[var(--space-4)] text-[16px] font-semibold text-[var(--text-primary)]"
                style={{ backgroundColor: active ? "var(--sheet-option-active-bg)" : "var(--sheet-option-bg)" }}
              >
                <span>{option.label}</span>
                <span>{active ? "✓" : ""}</span>
              </button>
            )
          })}
        </div>
      </BaseSheet>
    </PageShell>
  )
}
