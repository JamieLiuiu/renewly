import { ChartPie, Home, Settings } from "lucide-react"

import { cn } from "@/lib/utils"

export type BottomTab = "home" | "stats" | "settings"

export type BottomTabBarProps = {
  active: BottomTab
  onChange?: (tab: BottomTab) => void
  className?: string
}

type TabItem = {
  key: BottomTab
  label: string
  icon: typeof Home
}

const TABS: TabItem[] = [
  { key: "home", label: "首页", icon: Home },
  { key: "stats", label: "统计", icon: ChartPie },
  { key: "settings", label: "设置", icon: Settings },
]

export function BottomTabBar({ active, onChange, className }: BottomTabBarProps) {
  return (
    <nav
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[var(--app-max-width)]",
        className,
      )}
      aria-label="Primary"
    >
      <div
        className="mx-[var(--page-padding-x)] mb-[var(--space-3)] rounded-[26px] border border-[var(--border-lighter)] px-[var(--space-4)] py-[var(--space-3)] backdrop-blur"
        style={{
          backgroundColor: "var(--tab-bar-bg)",
          boxShadow: "var(--shadow-card)",
          paddingBottom: "calc(var(--space-3) + var(--safe-bottom) * 0.2)",
        }}
      >
        <ul className="m-0 grid list-none grid-cols-3 gap-[var(--space-3)] p-0">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const isActive = active === tab.key

            return (
              <li key={tab.key}>
                <button
                  type="button"
                  onClick={() => onChange?.(tab.key)}
                  className={cn(
                    "flex w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-tab-pill)] px-[var(--space-3)] py-[var(--space-2)] text-[13px] font-semibold transition-colors",
                    isActive
                      ? "bg-[var(--tab-item-active-bg)] text-[var(--text-primary)]"
                      : "bg-[var(--tab-item-inactive-bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
                  <span>{tab.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
