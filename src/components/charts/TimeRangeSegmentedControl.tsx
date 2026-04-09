import { cn } from "@/lib/utils"

export type TimeRange = "month" | "year" | "all"

export type TimeRangeSegmentedControlProps = {
  value: TimeRange
  onChange?: (next: TimeRange) => void
}

const RANGE_OPTIONS: Array<{ key: TimeRange; label: string }> = [
  { key: "month", label: "本月" },
  { key: "year", label: "本年" },
  { key: "all", label: "全部" },
]

export function TimeRangeSegmentedControl({
  value,
  onChange,
}: TimeRangeSegmentedControlProps) {
  return (
    <div className="grid grid-cols-3 gap-[var(--space-2)] rounded-[18px] bg-[var(--segmented-bg)] p-[var(--space-2)]">
      {RANGE_OPTIONS.map((option) => {
        const active = value === option.key

        return (
          <button
            key={option.key}
            type="button"
            onClick={() => onChange?.(option.key)}
            className={cn(
              "rounded-[14px] px-[var(--space-3)] py-[var(--space-2)] text-[17px] font-bold",
              "transition-colors duration-[var(--motion-fast)]",
              active
                ? "bg-[var(--segmented-active-bg)] text-[var(--segmented-active-text)]"
                : "text-[var(--text-primary)]/80",
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
