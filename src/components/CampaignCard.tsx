import type { Campaign } from '../types'
import { campaignStatus, daysLeft, formatEth, progressPct, statusLabel, uniqueBackerCount } from './format'
import { ProgressRing } from './ProgressRing'

type CampaignCardProps = {
  campaign: Campaign
  onSelect: (id: string) => void
}

export function CampaignCard({ campaign, onSelect }: CampaignCardProps) {
  const pct = progressPct(campaign.raisedEth, campaign.goalEth)
  const remaining = daysLeft(campaign.deadline)
  const status = campaignStatus(campaign)
  const backers = uniqueBackerCount(campaign.contributions)

  return (
    <button
      type="button"
      onClick={() => onSelect(campaign.id)}
      className="group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-panel text-left transition hover:border-gold/40 hover:shadow-[0_0_40px_rgba(239,108,31,0.08)]"
    >
      <div
        className="relative flex h-28 items-end justify-between px-5 pb-4"
        style={{
          background: `linear-gradient(135deg, ${campaign.coverColor} 0%, #0a0908 78%)`,
        }}
      >
        <span className="text-4xl drop-shadow-lg" aria-hidden="true">
          {campaign.coverEmoji}
        </span>
        <ProgressRing progress={pct} size={78} stroke={7} />
      </div>

      <div className="flex flex-1 flex-col px-5 py-4">
        <div className="flex items-center justify-between gap-3 text-[11px] tracking-[0.16em] uppercase">
          <span className="text-gold">{campaign.category}</span>
          <span className="text-fog">
            {status === 'live' ? `${remaining}d left` : statusLabel(status)}
          </span>
        </div>
        <h3 className="mt-2 font-display text-2xl text-cream group-hover:text-gold">
          {campaign.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-fog">
          {campaign.blurb}
        </p>

        <div className="mt-auto pt-5">
          <div className="mb-2 h-1 rounded-full bg-line">
            <div
              className="h-1 rounded-full bg-gradient-to-r from-gold to-molten"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex items-baseline justify-between gap-3 font-mono text-xs">
            <span className="text-cream">
              {formatEth(campaign.raisedEth)}
              <span className="text-fog"> / {formatEth(campaign.goalEth)} ETH</span>
            </span>
            <span className="text-fog">{backers} backers</span>
          </div>
        </div>
      </div>
    </button>
  )
}
