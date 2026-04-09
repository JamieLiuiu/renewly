import type { ButtonHTMLAttributes, ReactNode } from "react"

import { cn } from "@/lib/utils"

export type IconButtonProps = {
  ariaLabel: string
  icon: ReactNode
  size?: "md" | "lg"
  variant?: "soft" | "ghost" | "danger"
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label" | "children">

const SIZE_CLASS: Record<NonNullable<IconButtonProps["size"]>, string> = {
  md: "h-[var(--icon-btn-size-md)] w-[var(--icon-btn-size-md)]",
  lg: "h-[var(--icon-btn-size-lg)] w-[var(--icon-btn-size-lg)]",
}

const VARIANT_CLASS: Record<NonNullable<IconButtonProps["variant"]>, string> = {
  soft: "bg-[var(--icon-btn-bg)] text-[var(--text-primary)] hover:bg-[var(--icon-btn-bg-hover)]",
  ghost: "bg-transparent text-[var(--text-primary)] hover:bg-[var(--icon-btn-bg)]",
  danger: "bg-[var(--icon-btn-bg-danger)] text-[var(--accent-red)] hover:opacity-90",
}

export function IconButton({
  ariaLabel,
  icon,
  size = "md",
  variant = "soft",
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        "rounded-[var(--radius-icon-button)] border border-[var(--border-lighter)]",
        "active:scale-[0.985] focus-visible:outline-none",
        SIZE_CLASS[size],
        VARIANT_CLASS[variant],
        className,
      )}
      {...props}
    >
      <span className="inline-flex items-center justify-center [&_svg]:h-5 [&_svg]:w-5">
        {icon}
      </span>
    </button>
  )
}
