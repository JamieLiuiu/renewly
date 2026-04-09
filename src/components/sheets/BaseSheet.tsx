import { useEffect } from "react"
import type { ReactNode } from "react"

import { X } from "lucide-react"

import { cn } from "@/lib/utils"

export type BaseSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  children: ReactNode
  className?: string
}

export function BaseSheet({
  open,
  onOpenChange,
  title,
  children,
  className,
}: BaseSheetProps) {
  useEffect(() => {
    if (!open) return

    const onEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onOpenChange(false)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = open ? "hidden" : previousOverflow
    window.addEventListener("keydown", onEsc)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onEsc)
    }
  }, [open, onOpenChange])

  if (!open) return null

  return (
    <div
      className={cn(
        "fixed inset-0 z-50",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
      role="dialog"
      aria-modal="true"
      aria-label={title ?? "Sheet"}
      data-state={open ? "open" : "closed"}
    >
      <button
        type="button"
        className={cn(
          "absolute inset-0",
          "transition-opacity duration-[var(--motion-base)] ease-[var(--ease-standard)]",
          open ? "opacity-100" : "opacity-0",
        )}
        style={{ backgroundColor: "var(--sheet-backdrop)" }}
        aria-label="关闭弹层"
        onClick={() => onOpenChange(false)}
      />

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 mx-auto w-full max-w-[var(--app-max-width)] rounded-t-[var(--radius-sheet-top)] bg-[var(--bg-card)] px-[var(--space-5)] pt-[var(--space-3)]",
          "transition-transform duration-[var(--motion-base)] ease-[var(--ease-standard)]",
          open ? "translate-y-0" : "translate-y-[24px]",
          className,
        )}
        style={{
          boxShadow: "var(--shadow-sheet)",
          paddingBottom: "calc(var(--space-5) + var(--safe-bottom))",
          maxHeight: "82svh",
        }}
      >
        <div className="mx-auto mb-[var(--space-4)] h-1.5 w-10 rounded-full" style={{ backgroundColor: "var(--sheet-handle)" }} />

        <div className="mb-[var(--space-4)] flex items-center justify-between">
          <h3 className="m-0 text-[20px] font-bold text-[var(--text-primary)]">{title}</h3>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-soft)] text-[var(--text-secondary)]"
            aria-label="关闭"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="hide-scrollbar overflow-y-auto pb-[var(--space-2)]" style={{ maxHeight: "calc(82svh - 88px)" }}>
          {children}
        </div>
      </div>
    </div>
  )
}
