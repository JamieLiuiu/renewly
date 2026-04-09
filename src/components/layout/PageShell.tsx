import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type PageBackground = "home" | "stats" | "settings" | "neutral"

const BACKGROUND_MAP: Record<PageBackground, string> = {
  home: "var(--bg-page-home)",
  stats: "var(--bg-page-stats)",
  settings: "var(--bg-page-settings)",
  neutral: "var(--bg-page-neutral)",
}

export type PageShellProps = {
  children: ReactNode
  background?: PageBackground
  withTabBar?: boolean
  className?: string
}

export function PageShell({
  children,
  background = "neutral",
  withTabBar = false,
  className,
}: PageShellProps) {
  return (
    <div className={cn("min-h-full w-full", className)} style={{ backgroundColor: BACKGROUND_MAP[background] }}>
      <div
        className="mx-auto min-h-full w-full"
        style={{
          maxWidth: "var(--app-max-width)",
          paddingTop: "calc(var(--safe-top) + var(--space-6))",
          paddingLeft: "var(--page-padding-x)",
          paddingRight: "var(--page-padding-x)",
          paddingBottom: withTabBar
            ? "calc(var(--tab-bar-height) + var(--safe-bottom) + var(--space-6))"
            : "calc(var(--safe-bottom) + var(--space-8))",
        }}
      >
        {children}
      </div>
    </div>
  )
}
