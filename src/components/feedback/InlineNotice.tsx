import { cn } from "@/lib/utils"

export type InlineNoticeProps = {
  type?: "success" | "error" | "info"
  message: string
  className?: string
}

const STYLE_MAP: Record<NonNullable<InlineNoticeProps["type"]>, string> = {
  success: "bg-[var(--notice-success-bg)] text-[var(--notice-success-text)]",
  error: "bg-[var(--notice-error-bg)] text-[var(--notice-error-text)]",
  info: "bg-[var(--notice-info-bg)] text-[var(--notice-info-text)]",
}

export function InlineNotice({ type = "info", message, className }: InlineNoticeProps) {
  return (
    <div
      role="status"
      className={cn(
        "rounded-[18px] px-[var(--space-4)] py-[var(--space-3)] text-[14px] font-semibold",
        STYLE_MAP[type],
        className,
      )}
    >
      {message}
    </div>
  )
}
