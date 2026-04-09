type DonutSlice = {
  label: string
  percent: number
  color: string
}

export type StatDonutChartProps = {
  slices: DonutSlice[]
  size?: number
  strokeWidth?: number
}

export function StatDonutChart({
  slices,
  size = 228,
  strokeWidth = 30,
}: StatDonutChartProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  const computedSlices = slices.reduce<Array<DonutSlice & { length: number; dashOffset: number }>>((acc, slice) => {
    const previousLength = acc.reduce((sum, current) => sum + current.length, 0)
    const length = Math.max((slice.percent / 100) * circumference, 0)

    return [
      ...acc,
      {
        ...slice,
        length,
        dashOffset: -previousLength,
      },
    ]
  }, [])

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="分类占比">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--chart-track)"
        opacity="0.9"
        strokeWidth={strokeWidth}
      />

      {computedSlices.map((slice) => {
        return (
          <circle
            key={slice.label}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={slice.color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${slice.length} ${circumference - slice.length}`}
            strokeDashoffset={slice.dashOffset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        )
      })}
    </svg>
  )
}
