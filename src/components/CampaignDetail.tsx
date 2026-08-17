import { ArrowLeft } from 'lucide-react'
import type { Campaign, WalletSession } from '../types'
import { truncateAddress } from '../wallet'
import {
  campaignStatus,
  formatEth,
  formatTime,
  progressPct,
  statusLabel,
} from './format'
import { Button } from './Button'
import { ContributeForm } from './ContributeForm'
import { MilestoneTracker } from './MilestoneTracker'
import { StatsBar } from './StatsBar'

type CampaignDetailProps = {
  campaign: Campaign
  wallet: WalletSession | null
  lastTxHash: string | null
  onBack: () => void
  onConnect: () => void
  onContribute: (amountEth: number) => void
}

export function CampaignDetail({
  campaign,
  wallet,
  lastTxHash,
  onBack,
  onConnect,
  onContribute,
}: CampaignDetailProps) {
  const status = campaignStatus(campaign)
  const pct = progressPct(campaign.raisedEth, campaign.goalEth)
  const closed = status !== 'live'

  return (
    <article className="mx-auto max-w-6xl px-5 py-10">
      <Button variant="ghost" onClick={onBack} className="mb-6 px-0 text-fog">
        <ArrowLeft className="size-4" />
        All campaigns
      </Button>

      <div
        className="relative overflow-hidden rounded-sm border border-line px-6 py-10 sm:px-10"
        style={{
          background: `linear-gradient(120deg, ${campaign.coverColor} 0%, #0a0908 62%)`,
        }}
      >
        <p className="text-[11px] tracking-[0.22em] text-gold uppercase">
          {campaign.category} · {statusLabel(status)}
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-display text-5xl text-cream">{campaign.title}</h1>
          <span className="text-5xl" aria-hidden="true">
            {campaign.coverEmoji}
          </span>
        </div>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream/80">
          {campaign.blurb}
        </p>
        <p className="mt-4 font-mono text-xs text-fog">
          Creator {truncateAddress(campaign.creator)} · Goal{' '}
          {formatEth(campaign.goalEth)} ETH
        </p>
      </div>

      <div className="mt-6">
        <StatsBar campaign={campaign} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <MilestoneTracker
            raisedEth={campaign.raisedEth}
            goalEth={campaign.goalEth}
          />

          <section className="rounded-sm border border-line bg-panel p-5">
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="font-display text-xl text-cream">Contributions</h2>
              <p className="font-mono text-xs text-fog">{pct.toFixed(1)}% filled</p>
            </div>
            {campaign.contributions.length === 0 ? (
              <p className="text-sm text-fog">No backers yet. Be the first.</p>
            ) : (
              <ul className="divide-y divide-line">
                {campaign.contributions.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-3"
                  >
                    <div>
                      <p className="font-mono text-xs text-cream">
                        {truncateAddress(item.from)}
                      </p>
                      <p className="mt-1 font-mono text-[10px] break-all text-fog">
                        {item.txHash}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm text-gold">
                        {formatEth(item.amountEth)} ETH
                      </p>
                      <p className="text-[11px] text-fog">
                        {formatTime(item.timestamp)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <div className="space-y-4">
          <ContributeForm
            wallet={wallet}
            disabled={closed}
            lastTxHash={lastTxHash}
            onConnect={onConnect}
            onContribute={onContribute}
          />
          {status === 'funded' ? (
            <p className="rounded-sm border border-gold/30 bg-gold/10 px-4 py-3 text-sm text-gold">
              Goal met after deadline: the creator may withdraw the pot in the
              sample contract.
            </p>
          ) : null}
          {status === 'unmet' ? (
            <p className="rounded-sm border border-line px-4 py-3 text-sm text-fog">
              Deadline passed without the goal. Backers may refund their pledge
              in the sample contract.
            </p>
          ) : null}
        </div>
      </div>
    </article>
  )
}
