import { useId } from 'react'

type ProgressRingProps = {
  progress: number
  size?: number
  stroke?: number
  label?: string
}

export function ProgressRing({
  progress,
  size = 92,
  stroke = 8,
  label,
}: ProgressRingProps) {
  const reactId = useId().replace(/:/g, '')
  const clamped = Math.min(100, Math.max(0, progress))
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (clamped / 100) * circumference
  const gradientId = `ring-${reactId}`

  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
      aria-label={label ?? `${Math.round(clamped)} percent funded`}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e8b14a" />
            <stop offset="100%" stopColor="#ef6c1f" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#2a261f"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-lg leading-none text-cream">
          {Math.round(clamped)}
        </span>
        <span className="mt-0.5 text-[10px] tracking-[0.14em] text-fog uppercase">
          pct
        </span>
      </div>
    </div>
  )
}
