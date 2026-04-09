import { cn } from "@/lib/utils"

export type HeroIconProps = {
  icon: string
  iconBg?: string
  name?: string
  className?: string
}

export function HeroIcon({ icon, iconBg = "#f3f4f6", name, className }: HeroIconProps) {
  return (
    <div className={cn("relative mx-auto flex w-full max-w-[220px] flex-col items-center", className)}>
      <span className="absolute left-3 top-9 h-3 w-3 rounded-sm bg-[var(--accent-lime)] opacity-80" />
      <span className="absolute right-5 top-6 h-2 w-2 rounded-full bg-[var(--accent-green)]" />
      <span className="absolute right-1 top-11 h-1.5 w-1.5 rounded-full bg-[var(--accent-blue)]" />

      <div className="flex h-[108px] w-[108px] items-center justify-center rounded-full bg-[var(--hero-ring-bg)]">
        <div
          className="flex h-[76px] w-[76px] items-center justify-center rounded-full text-[36px]"
          style={{ backgroundColor: iconBg }}
        >
          {icon}
        </div>
      </div>

      {name ? (
        <h2 className="mt-[var(--space-3)] text-[38px] leading-[1] font-[780] text-[var(--text-primary)]">
          {name}
        </h2>
      ) : null}
    </div>
  )
}
