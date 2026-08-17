import { ArrowUpRight } from 'lucide-react'
import { Button } from './Button'
import { formatEth } from './format'

type HeroProps = {
  campaignCount: number
  totalRaised: number
  totalBackers: number
  onBrowse: () => void
  onCreate: () => void
}

export function Hero({
  campaignCount,
  totalRaised,
  totalBackers,
  onBrowse,
  onCreate,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(239,108,31,0.16),transparent_42%),radial-gradient(ellipse_at_bottom_left,rgba(232,177,74,0.08),transparent_36%)]" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.4fr_0.8fr] md:py-20">
        <div>
          <p className="text-[11px] tracking-[0.28em] text-gold uppercase">
            Educational demo · All-or-nothing raises
          </p>
          <h1 className="mt-4 max-w-xl font-display text-5xl leading-[1.05] text-cream sm:text-6xl">
            Raise in public.
            <span className="block italic text-gold">Settle on-chain.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-fog">
            ChainRaise is a local demo of milestone-backed crowdfunding. Create a
            campaign, back it from a demo balance, and watch the pot move toward
            25, 50, 75, and 100 percent of goal.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={onCreate}>Launch a campaign</Button>
            <Button variant="line" onClick={onBrowse}>
              Browse raises
              <ArrowUpRight className="size-4" />
            </Button>
          </div>
        </div>

        <aside className="flex flex-col justify-end">
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-3 md:grid-cols-1">
            <Stat label="Raised across the board" value={`${formatEth(totalRaised)} ETH`} />
            <Stat label="Live campaigns" value={String(campaignCount)} />
            <Stat label="Unique backers" value={String(totalBackers)} />
          </dl>
        </aside>
      </div>
    </section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-panel px-5 py-4">
      <dt className="text-[11px] tracking-[0.18em] text-fog uppercase">{label}</dt>
      <dd className="mt-1 font-display text-2xl text-cream">{value}</dd>
    </div>
  )
}
