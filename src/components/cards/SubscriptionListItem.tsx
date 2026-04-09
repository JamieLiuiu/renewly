import { cn } from "@/lib/utils"

export type SubscriptionListItemProps = {
  icon: string
  iconBg?: string
  name: string
  subtitle?: string
  priceText: string
  metaText?: string
  onClick?: () => void
  compact?: boolean
  metaHighlight?: boolean
  className?: string
}

export function SubscriptionListItem({
  icon,
  iconBg = "#f1f3f5",
  name,
  subtitle,
  priceText,
  metaText,
  onClick,
  compact = false,
  metaHighlight = false,
  className,
}: SubscriptionListItemProps) {
  const baseClassName = cn(
    "w-full rounded-[var(--radius-card)] border border-[var(--border-lighter)] bg-[var(--bg-card)]",
    compact ? "px-[var(--space-3)] py-[var(--space-3)]" : "px-[var(--space-4)] py-[var(--space-4)]",
    "grid grid-cols-[56px_1fr_auto] items-center gap-[var(--space-3)] text-left",
    onClick && "cursor-pointer transition-colors hover:bg-[var(--bg-soft)]",
    className,
  )

  const content = (
    <>
      <div
        className="flex h-12 w-12 items-center justify-center rounded-[18px] text-[24px]"
        style={{ backgroundColor: iconBg }}
      >
        {icon}
      </div>

      <div className="min-w-0">
        <p className="truncate text-[18px] leading-[1.2] font-[700] text-[var(--text-primary)]">{name}</p>
        {subtitle ? (
          <p className="mt-1 truncate text-[14px] font-medium text-[var(--text-secondary)]">{subtitle}</p>
        ) : null}
      </div>

      <div className="min-w-[110px] text-right">
        <p className="text-[29px] leading-[1] font-[780] tracking-[-0.01em] text-[var(--text-primary)]">{priceText}</p>
        {metaText ? (
          <p
            className={cn(
              "mt-1 text-[13px] font-semibold",
              metaHighlight ? "text-[var(--accent-red)]" : "text-[var(--text-secondary)]",
            )}
          >
            {metaText}
          </p>
        ) : null}
      </div>
    </>
  )

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={baseClassName} style={{ boxShadow: "var(--shadow-card)" }}>
        {content}
      </button>
    )
  }

  return (
    <div className={baseClassName} style={{ boxShadow: "var(--shadow-card)" }}>
      {content}
    </div>
  )
}
