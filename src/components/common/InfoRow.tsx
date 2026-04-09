import { cn } from "@/lib/utils"

export type InfoRowProps = {
  label: string
  value: string
  className?: string
  danger?: boolean
}

export function InfoRow({ label, value, className, danger = false }: InfoRowProps) {
  return (
    <div className={cn("grid grid-cols-[1fr_auto] items-center py-[var(--space-3)]", className)}>
      <span className="text-[15px] font-semibold text-[var(--text-soft)]">{label}</span>
      <span
        className={cn(
          "text-[15px] font-semibold text-[var(--text-primary)]",
          value === "--" && "text-[var(--text-muted)]",
          danger && "text-[var(--accent-red)]",
        )}
      >
        {value}
      </span>
    </div>
  )
}
