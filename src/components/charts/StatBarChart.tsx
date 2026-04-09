import { cn } from "@/lib/utils"

type BarItem = {
  label: string
  value: number
  active?: boolean
  bubbleText?: string
}

export type StatBarChartProps = {
  items: BarItem[]
}

export function StatBarChart({ items }: StatBarChartProps) {
  if (items.length === 0) return null

  const max = Math.max(...items.map((item) => item.value), 1)

  return (
    <div>
      <div className="mb-[var(--space-3)] grid grid-cols-4 text-[12px] font-semibold text-[var(--text-muted)]">
        <span>高</span>
        <span>中高</span>
        <span>中</span>
        <span>低</span>
      </div>

      <div className="relative grid grid-cols-7 items-end gap-[var(--space-3)]">
        <div className="pointer-events-none absolute inset-x-0 top-[12%] h-px bg-[var(--chart-grid)]" />
        <div className="pointer-events-none absolute inset-x-0 top-[42%] h-px bg-[var(--chart-grid)]" />
        <div className="pointer-events-none absolute inset-x-0 top-[72%] h-px bg-[var(--chart-grid)]" />

        {items.map((item) => {
          const height = Math.max(34, (item.value / max) * 148)

          return (
            <div key={item.label} className="relative flex flex-col items-center gap-[var(--space-2)]">
              {item.active && item.bubbleText ? (
                <div className="absolute -top-10 rounded-full bg-[var(--accent-violet)] px-[var(--space-3)] py-1 text-[11px] font-bold text-white">
                  {item.bubbleText}
                </div>
              ) : null}

              <div
                className={cn(
                  "w-[26px] rounded-[999px] transition-colors",
                  item.active ? "bg-[var(--accent-violet)]" : "bg-[var(--chart-bar-muted)]",
                )}
                style={{ height }}
              />

              <span className={cn("text-[12px] font-semibold", item.active ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]")}>
                {item.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
