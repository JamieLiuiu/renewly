import { cn } from "@/lib/utils"

export type SummaryBannerCardProps = {
  title: string
  amount: string
  meta: string
  decorative?: boolean
  className?: string
}

export function SummaryBannerCard({
  title,
  amount,
  meta,
  decorative = true,
  className,
}: SummaryBannerCardProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-banner)] px-[var(--space-5)] py-[var(--space-6)]",
        className,
      )}
      style={{
        background: "var(--banner-gradient)",
        boxShadow: "var(--shadow-card)",
      }}
    >
      {decorative ? (
        <div className="pointer-events-none absolute right-[var(--space-5)] top-[var(--space-4)] h-14 w-14 opacity-45">
          <div className="grid h-full w-full grid-cols-6 gap-1">
            {Array.from({ length: 36 }, (_, idx) => idx).map((dot) => (
              <span
                key={dot}
                className="h-1 w-1 rounded-full bg-[var(--accent-violet)]"
              />
            ))}
          </div>
        </div>
      ) : null}

      <p className="m-0 text-[18px] font-bold text-[var(--text-primary)]">{title}</p>
      <p className="mt-[var(--space-2)] text-[44px] leading-[1.05] font-[800] tracking-[-0.03em] text-[var(--text-primary)]">
        {amount}
      </p>

      <div className="mt-[var(--space-5)] rounded-[22px] bg-white/48 px-[var(--space-4)] py-[var(--space-3)]">
        <p className="m-0 text-[14px] font-semibold text-[var(--text-secondary)]">{meta}</p>
      </div>
    </section>
  )
}
