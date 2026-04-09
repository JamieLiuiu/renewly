import { ArrowLeft, Check, ChevronRight } from "lucide-react"
import { useMemo, useState } from "react"

import { navigate } from "@/app/navigation"
import { FormRow } from "@/components/forms/FormRow"
import { HeroIcon } from "@/components/common/HeroIcon"
import { IconButton } from "@/components/common/IconButton"
import { InlineNotice } from "@/components/feedback/InlineNotice"
import { MobileHeader } from "@/components/layout/MobileHeader"
import { PageShell } from "@/components/layout/PageShell"
import { BaseSheet } from "@/components/sheets/BaseSheet"
import { useCreateSubscription } from "@/features/subscriptions/hooks/useCreateSubscription"
import type { BillingCycle, SubscriptionCategory } from "@/features/subscriptions/types"

const CATEGORIES: SubscriptionCategory[] = [
  "热门",
  "影音娱乐",
  "效率工具",
  "阅读学习",
  "生活方式",
  "社交",
  "金融",
  "交通",
  "其他",
]

const CYCLES: Array<{ label: string; value: BillingCycle }> = [
  { label: "按周订阅", value: "weekly" },
  { label: "按月订阅", value: "monthly" },
  { label: "按季订阅", value: "quarterly" },
  { label: "按年订阅", value: "yearly" },
]

export function SubscriptionFormPage() {
  const { createSubscription, saving } = useCreateSubscription()

  const [iconSheetOpen, setIconSheetOpen] = useState(false)
  const [name, setName] = useState("")
  const [category, setCategory] = useState<SubscriptionCategory>("生活方式")
  const [price, setPrice] = useState("")
  const [cycle, setCycle] = useState<BillingCycle>("monthly")
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10))
  const [endDate, setEndDate] = useState("")
  const [note, setNote] = useState("")
  const [notice, setNotice] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const cycleLabel = useMemo(() => CYCLES.find((item) => item.value === cycle)?.label ?? "按月订阅", [cycle])

  const parsedPrice = Number(price)
  const nameError = name.trim() ? "" : "请输入订阅名称"
  const priceError = price.trim() === "" || !Number.isFinite(parsedPrice) || parsedPrice < 0 ? "请输入有效价格" : ""
  const startDateError = startDate ? "" : "请选择开始时间"

  const onSubmit = () => {
    if (nameError || priceError || startDateError) {
      setNotice({ type: "error", message: nameError || priceError || startDateError })
      return
    }

    createSubscription({
      name: name.trim(),
      iconType: "preset",
      icon: "📦",
      category,
      price: parsedPrice,
      currency: "CNY",
      billingCycle: cycle,
      trialCycle: "none",
      startDate,
      endDate: endDate || null,
      reminderDays: 3,
      note,
      source: "manual",
      status: "active",
      nextBillingDate: null,
      isCurrentPeriodPaid: false,
    })

    setNotice({ type: "success", message: "保存成功，正在返回首页" })
    window.setTimeout(() => navigate("/"), 320)
  }

  return (
    <PageShell background="neutral">
      <MobileHeader
        leftAction={<IconButton ariaLabel="返回" icon={<ArrowLeft />} onClick={() => navigate("/subscriptions/library")} />}
        rightAction={<IconButton ariaLabel="保存" icon={<Check />} onClick={onSubmit} disabled={saving} />}
      />

      <div className="space-y-[var(--section-gap)]">
        <button type="button" onClick={() => setIconSheetOpen(true)} className="w-full">
          <HeroIcon icon="📦" iconBg="#d8dde5" name={name || "点击此处输入订阅名称"} />
        </button>

        {notice ? <InlineNotice type={notice.type} message={notice.message} /> : null}

        <div className="space-y-[var(--space-3)]">
          <FormRow
            label="名称"
            error={notice?.type === "error" ? nameError : ""}
            value={(
              <input
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  if (notice) setNotice(null)
                }}
                placeholder="请输入名称"
                className="w-full bg-transparent text-right text-[16px] font-semibold text-[var(--text-primary)] outline-none"
              />
            )}
            multiline
          />

          <FormRow
            label="分类"
            value={(
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value as SubscriptionCategory)}
                className="bg-transparent text-[16px] font-semibold text-[var(--text-primary)] outline-none"
              >
                {CATEGORIES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            )}
          />

          <FormRow
            label="价格"
            error={notice?.type === "error" ? priceError : ""}
            value={(
              <input
                type="number"
                inputMode="decimal"
                value={price}
                onChange={(event) => {
                  setPrice(event.target.value)
                  if (notice) setNotice(null)
                }}
                placeholder="0"
                className="w-[120px] bg-transparent text-right text-[16px] font-semibold text-[var(--text-primary)] outline-none"
              />
            )}
          />

          <FormRow
            label="订阅周期"
            value={(
              <select
                value={cycle}
                onChange={(event) => setCycle(event.target.value as BillingCycle)}
                className="bg-transparent text-[16px] font-semibold text-[var(--text-primary)] outline-none"
              >
                {CYCLES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            )}
            trailing={<ChevronRight className="h-4 w-4" />}
          />

          <FormRow label="免费试用周期" value="无试用周期" disabled />

          <FormRow
            label="开始订阅时间"
            error={notice?.type === "error" ? startDateError : ""}
            value={(
              <input
                type="date"
                value={startDate}
                onChange={(event) => {
                  setStartDate(event.target.value)
                  if (notice) setNotice(null)
                }}
                className="bg-transparent text-[16px] font-semibold text-[var(--text-primary)] outline-none"
              />
            )}
          />

          <FormRow
            label="结束订阅时间"
            value={(
              <input
                type="date"
                value={endDate}
                onChange={(event) => setEndDate(event.target.value)}
                className="bg-transparent text-[16px] font-semibold text-[var(--text-primary)] outline-none"
              />
            )}
            placeholder="请选择结束时间"
          />

          <FormRow label="订阅到期提醒" value="提前 3 天提醒" disabled />

          <FormRow
            label="订阅描述"
            value={(
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="请输入订阅描述"
                className="min-h-20 w-full resize-none bg-transparent text-[16px] font-medium text-[var(--text-primary)] outline-none"
              />
            )}
            multiline
          />

          <p className="m-0 text-[13px] font-medium text-[var(--text-secondary)]">当前周期：{cycleLabel}</p>
        </div>
      </div>

      <BaseSheet open={iconSheetOpen} onOpenChange={setIconSheetOpen} title="图标来源">
        <div className="space-y-[var(--space-3)]">
          {[
            "从 AppStore 获取",
            "选择预置图标",
            "从相册选择",
            "取消",
          ].map((text, index) => (
            <button
              key={text}
              type="button"
              className="h-[52px] w-full rounded-[14px] border border-[var(--border-soft)] text-[18px] font-bold text-[var(--text-primary)]"
              style={{ backgroundColor: index === 3 ? "var(--sheet-option-active-bg)" : "var(--sheet-option-bg)" }}
              onClick={() => setIconSheetOpen(false)}
            >
              {text}
            </button>
          ))}
        </div>
      </BaseSheet>
    </PageShell>
  )
}
