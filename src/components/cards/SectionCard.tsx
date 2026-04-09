import type { ElementType, HTMLAttributes, ReactNode } from "react"

import { cn } from "@/lib/utils"

export type SectionCardProps = {
  as?: ElementType
  children: ReactNode
  padding?: "none" | "sm" | "md" | "lg"
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, "className" | "children">

const PADDING_CLASS: Record<NonNullable<SectionCardProps["padding"]>, string> = {
  none: "p-0",
  sm: "p-[var(--space-4)]",
  md: "p-[var(--space-5)]",
  lg: "p-[var(--space-6)]",
}

export function SectionCard({
  as,
  children,
  padding = "md",
  className,
  ...props
}: SectionCardProps) {
  const Comp = (as || "section") as ElementType

  return (
    <Comp
      className={cn(
        "rounded-[var(--radius-card)] border border-[var(--border-lighter)] bg-[var(--bg-card)]",
        "transition-colors duration-[var(--motion-fast)]",
        PADDING_CLASS[padding],
        className,
      )}
      style={{ boxShadow: "var(--shadow-card)" }}
      {...props}
    >
      {children}
    </Comp>
  )
}
