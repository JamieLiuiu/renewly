import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export type MobileHeaderProps = {
  title?: string
  subtitle?: string
  leftAction?: ReactNode
  rightAction?: ReactNode
  centered?: boolean
  className?: string
}

export function MobileHeader({
  title,
  subtitle,
  leftAction,
  rightAction,
  centered = false,
  className,
}: MobileHeaderProps) {
  const hasActions = Boolean(leftAction || rightAction)

  return (
    <header className={cn("mb-[var(--header-gap)]", className)}>
      {hasActions ? (
        <div className="mb-[var(--space-5)] grid grid-cols-[56px_1fr_56px] items-center">
          <div className="flex justify-start">{leftAction}</div>
          <div className="min-h-[1px]" />
          <div className="flex justify-end">{rightAction}</div>
        </div>
      ) : null}

      {(title || subtitle) && (
        <div className={cn(centered ? "text-center" : "text-left")}>
          {title ? (
            <h1
              className={cn(
                "m-0 text-[30px] leading-[1.08] font-[780] tracking-[-0.02em] text-[var(--text-primary)]",
                centered && "text-[28px]",
              )}
            >
              {title}
            </h1>
          ) : null}
          {subtitle ? (
            <p className="mt-[var(--space-2)] text-[14px] font-medium text-[var(--text-secondary)]">{subtitle}</p>
          ) : null}
        </div>
      )}
    </header>
  )
}
