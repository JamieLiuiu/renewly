import { ArrowLeft, Check, Trash2 } from "lucide-react"
import { useState } from "react"

import { navigate } from "@/app/navigation"
import { FormRow } from "@/components/forms/FormRow"
import { HeroIcon } from "@/components/common/HeroIcon"
import { IconButton } from "@/components/common/IconButton"
import { EmptyStateCard } from "@/components/feedback/EmptyStateCard"
import { InlineNotice } from "@/components/feedback/InlineNotice"
import { MobileHeader } from "@/components/layout/MobileHeader"
import { PageShell } from "@/components/layout/PageShell"
import { useDeleteSubscription } from "@/features/subscriptions/hooks/useDeleteSubscription"
import { useSubscription } from "@/features/subscriptions/hooks/useSubscription"
import { useUpdateSubscription } from "@/features/subscriptions/hooks/useUpdateSubscription"
import type { BillingCycle, Subscription, SubscriptionCategory } from "@/features/subscriptions/types"

const CATEGORIES: SubscriptionCategory[] = ["热门", "影音娱乐", "效率工具", "阅读学习", "生活方式", "社交", "金融", "交通", "其他"]
const CYCLES: Array<{ label: string; value: BillingCycle }> = [
  { label: "按周订阅", value: "weekly" },
  { label: "按月订阅", value: "monthly" },
  { label: "按季订阅", value: "quarterly" },
  { label: "按年订阅", value: "yearly" },
]

export function SubscriptionEditPage({ subscriptionId }: { subscriptionId: string }) {
  const { item } = useSubscription(subscriptionId)

  if (!item) {
    return (
      <PageShell background="neutral">
        <MobileHeader leftAction={<IconButton ariaLabel="返回" icon={<ArrowLeft />} onClick={() => navigate("/")} />} />
        <EmptyStateCard
          title="订阅不存在"
          description="这条订阅已被删除或链接失效"
          actionText="返回首页"
          onAction={() => navigate("/")}
        />
      </PageShell>
    )
  }

  return <SubscriptionEditForm key={item.id} subscriptionId={item.id} item={item} />
}

function SubscriptionEditForm({ subscriptionId, item }: { subscriptionId: string; item: Subscription }) {
  const { updateSubscription, saving } = useUpdateSubscription()
  const { deleteSubscription, deleting } = useDeleteSubscription()

  const [name, setName] = useState(item.name)
  const [category, setCategory] = useState<SubscriptionCategory>(item.category)
  const [price, setPrice] = useState(String(item.price))
  const [cycle, setCycle] = useState<BillingCycle>(item.billingCycle)
  const [startDate, setStartDate] = useState(item.startDate)
  const [endDate, setEndDate] = useState(item.endDate ?? "")
  const [note, setNote] = useState(item.note ?? "")
  const [notice, setNotice] = useState<{ type: "success" | "error" | "info"; message: string } | null>(null)

  const parsedPrice = Number(price)
  const nameError = name.trim() ? "" : "请输入订阅名称"
  const priceError = price.trim() === "" || !Number.isFinite(parsedPrice) || parsedPrice < 0 ? "请输入有效价格" : ""
  const startDateError = startDate ? "" : "请选择开始时间"

  const onSave = () => {
    if (nameError || priceError || startDateError) {
      setNotice({ type: "error", message: nameError || priceError || startDateError })
      return
    }

    updateSubscription(subscriptionId, {
      name: name.trim(),
      category,
      price: parsedPrice,
      billingCycle: cycle,
      startDate,
      endDate: endDate || null,
      note,
    })

    setNotice({ type: "success", message: "保存成功，正在返回详情" })
    window.setTimeout(() => navigate("/subscriptions/" + item.id), 280)
  }

  const onDelete = () => {
    const confirmed = window.confirm("确认删除这条订阅？")
    if (!confirmed) return

    deleteSubscription(item.id)
    setNotice({ type: "info", message: "已删除，正在返回首页" })
    window.setTimeout(() => navigate("/"), 240)
  }

  return (
    <PageShell background="neutral">
      <MobileHeader
        leftAction={<IconButton ariaLabel="返回" icon={<ArrowLeft />} onClick={() => navigate("/subscriptions/" + item.id)} />}
        rightAction={(
          <div className="flex items-center gap-[var(--space-2)]">
            <IconButton ariaLabel="删除" icon={<Trash2 />} variant="danger" onClick={onDelete} disabled={deleting} />
            <IconButton ariaLabel="保存" icon={<Check />} onClick={onSave} disabled={saving} />
          </div>
        )}
      />

      <div className="space-y-[var(--section-gap)]">
        <HeroIcon icon={item.icon} name={name || item.name} />

        {notice ? <InlineNotice type={notice.type} message={notice.message} /> : null}

        <div className="space-y-[var(--space-3)]">
          <FormRow
            label="名称"
            error={notice?.type === "error" ? nameError : ""}
            value={<input value={name} onChange={(event) => {
              setName(event.target.value)
              if (notice) setNotice(null)
            }} className="w-full bg-transparent text-right outline-none" />}
          />

          <FormRow label="分类" value={(
            <select value={category} onChange={(event) => {
              setCategory(event.target.value as SubscriptionCategory)
              if (notice) setNotice(null)
            }} className="bg-transparent outline-none">
              {CATEGORIES.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          )} />

          <FormRow
            label="价格"
            error={notice?.type === "error" ? priceError : ""}
            value={<input type="number" value={price} onChange={(event) => {
              setPrice(event.target.value)
              if (notice) setNotice(null)
            }} className="w-[120px] bg-transparent text-right outline-none" />}
          />

          <FormRow label="订阅周期" value={(
            <select value={cycle} onChange={(event) => {
              setCycle(event.target.value as BillingCycle)
              if (notice) setNotice(null)
            }} className="bg-transparent outline-none">
              {CYCLES.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          )} />

          <FormRow
            label="开始订阅时间"
            error={notice?.type === "error" ? startDateError : ""}
            value={<input type="date" value={startDate} onChange={(event) => {
              setStartDate(event.target.value)
              if (notice) setNotice(null)
            }} className="bg-transparent outline-none" />}
          />
          <FormRow label="结束订阅时间" value={<input type="date" value={endDate} onChange={(event) => {
            setEndDate(event.target.value)
            if (notice) setNotice(null)
          }} className="bg-transparent outline-none" />} />
          <FormRow label="订阅到期提醒" value="提前 3 天提醒" disabled />
          <FormRow label="订阅描述" value={<textarea value={note} onChange={(event) => {
            setNote(event.target.value)
            if (notice) setNotice(null)
          }} className="min-h-20 w-full resize-none bg-transparent outline-none" />} multiline />
        </div>
      </div>
    </PageShell>
  )
}
