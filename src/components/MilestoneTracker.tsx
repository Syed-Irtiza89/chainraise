import { Check } from 'lucide-react'
import { formatEth, progressPct } from './format'

const MILESTONES = [25, 50, 75, 100] as const

type MilestoneTrackerProps = {
  raisedEth: number
  goalEth: number
}

export function MilestoneTracker({ raisedEth, goalEth }: MilestoneTrackerProps) {
  const pct = progressPct(raisedEth, goalEth)

  return (
    <section className="rounded-sm border border-line bg-panel/80 p-5">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] tracking-[0.22em] text-gold uppercase">
            Milestones
          </p>
          <h3 className="mt-1 font-display text-xl text-cream">Release track</h3>
        </div>
        <p className="font-mono text-xs text-fog">{pct.toFixed(1)}% of goal</p>
      </div>

      <div className="relative mt-2 h-1.5 rounded-full bg-line">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-gold to-molten"
          style={{ width: `${pct}%` }}
        />
      </div>

      <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {MILESTONES.map((mark) => {
          const reached = pct + 0.0001 >= mark
          const threshold = (mark / 100) * goalEth
          return (
            <li
              key={mark}
              className={`rounded-sm border px-3 py-3 ${
                reached
                  ? 'border-gold/40 bg-gold/10 text-gold'
                  : 'border-line bg-ink/40 text-fog'
              }`}
            >
              <div className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase">
                {reached ? (
                  <Check className="size-3.5" strokeWidth={2.4} />
                ) : (
                  <span className="size-3.5 rounded-full border border-current" />
                )}
                {mark}%
              </div>
              <p className="mt-2 font-mono text-sm text-cream">
                {formatEth(threshold)} ETH
              </p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
