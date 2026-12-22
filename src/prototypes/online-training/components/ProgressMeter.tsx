type ProgressMeterProps = {
  label: string
  value: number
  max?: number
}

export function ProgressMeter({ label, value, max = 100 }: ProgressMeterProps) {
  const safeMax = max <= 0 ? 1 : max
  const clamped = Math.min(Math.max(value, 0), safeMax)
  const percent = Math.round((clamped / safeMax) * 100)

  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-sm text-foreground">
          {percent}% complete
          <span className="sr-only">
            {` ${clamped} of ${safeMax}`}
          </span>
        </p>
      </div>
      <div
        className="h-3 w-full overflow-hidden rounded-full border border-border bg-muted"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={clamped}
        aria-valuetext={`${percent}% complete`}
      >
        <div
          className="h-full bg-primary"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
