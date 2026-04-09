import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export type FormRowProps = {
  label: string
  value?: ReactNode
  placeholder?: string
  onClick?: () => void
  leading?: ReactNode
  trailing?: ReactNode
  multiline?: boolean
  danger?: boolean
  error?: string
  disabled?: boolean
  className?: string
}

export function FormRow({
  label,
  value,
  placeholder,
  onClick,
  leading,
  trailing,
  multiline = false,
  danger = false,
  error,
  disabled = false,
  className,
}: FormRowProps) {
  const content = (
    <>
      <div className="flex items-center gap-[var(--space-3)]">
        {leading ? <span className="inline-flex items-center">{leading}</span> : null}
        <span className={cn("text-[16px] font-semibold", danger ? "text-[var(--accent-red)]" : "text-[var(--text-secondary)]")}>
          {label}
        </span>
      </div>

      <div
        className={cn(
          "min-w-0 text-right text-[16px] font-semibold",
          value ? "text-[var(--text-primary)]" : "text-[var(--text-muted)]",
          multiline && "text-left",
          danger && "text-[var(--accent-red)]",
          disabled && "opacity-70",
        )}
      >
        <span className={cn(multiline && "line-clamp-2")}>{value ?? placeholder ?? "--"}</span>
        {trailing ? <span className="ml-[var(--space-2)] inline-flex align-middle">{trailing}</span> : null}
      </div>
    </>
  )

  const baseClassName = cn(
    "w-full rounded-[var(--radius-form-row)] border bg-[var(--bg-card)]",
    "px-[var(--space-5)] py-[var(--space-4)]",
    "grid items-center gap-[var(--space-3)]",
    multiline ? "grid-cols-1" : "grid-cols-[minmax(84px,1fr)_minmax(140px,2fr)]",
    error ? "border-[var(--accent-red)]/60" : "border-[var(--border-soft)]",
    onClick && !disabled && "cursor-pointer hover:bg-[var(--bg-soft)]",
    disabled && "pointer-events-none opacity-70",
    className,
  )

  return (
    <div className="space-y-[var(--space-2)]">
      {onClick ? (
        <button type="button" onClick={onClick} disabled={disabled} className={cn(baseClassName, "text-left")}>
          {content}
        </button>
      ) : (
        <div className={baseClassName}>{content}</div>
      )}

      {error ? <p className="m-0 text-[13px] font-semibold text-[var(--accent-red)]">{error}</p> : null}
    </div>
  )
}
