import { SectionCard } from "@/components/cards/SectionCard"

export type EmptyStateCardProps = {
  title: string
  description: string
  actionText?: string
  onAction?: () => void
}

export function EmptyStateCard({
  title,
  description,
  actionText,
  onAction,
}: EmptyStateCardProps) {
  return (
    <SectionCard className="text-center" padding="lg">
      <p className="m-0 text-[18px] font-bold text-[var(--text-primary)]">{title}</p>
      <p className="mt-[var(--space-2)] text-[14px] font-medium text-[var(--text-secondary)]">{description}</p>

      {actionText && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="mt-[var(--space-4)] inline-flex h-11 items-center justify-center rounded-full bg-[var(--bg-soft-strong)] px-[var(--space-5)] text-[14px] font-semibold text-[var(--text-primary)]"
        >
          {actionText}
        </button>
      ) : null}
    </SectionCard>
  )
}
