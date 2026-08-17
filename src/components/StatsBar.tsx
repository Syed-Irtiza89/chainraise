import type { ReactNode } from 'react'
import { Clock, Target, Users } from 'lucide-react'
import type { Campaign } from '../types'
import { daysLeft, formatEth, uniqueBackerCount } from './format'

type StatsBarProps = {
  campaign: Campaign
}

export function StatsBar({ campaign }: StatsBarProps) {
  const remaining = daysLeft(campaign.deadline)
  const backers = uniqueBackerCount(campaign.contributions)

  return (
    <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-sm border border-line bg-line">
      <Stat
        icon={<Target className="size-4 text-gold" />}
        label="Total raised"
        value={`${formatEth(campaign.raisedEth)} ETH`}
      />
      <Stat
        icon={<Users className="size-4 text-gold" />}
        label="Backers"
        value={String(backers)}
      />
      <Stat
        icon={<Clock className="size-4 text-gold" />}
        label="Days left"
        value={remaining === 0 ? 'Closed' : String(remaining)}
      />
    </dl>
  )
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: ReactNode
  label: string
  value: string
}) {
  return (
    <div className="bg-panel px-4 py-4">
      <dt className="flex items-center gap-2 text-[11px] tracking-[0.16em] text-fog uppercase">
        {icon}
        {label}
      </dt>
      <dd className="mt-2 font-display text-2xl text-cream">{value}</dd>
    </div>
  )
}
