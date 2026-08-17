import { useState } from 'react'
import type { Campaign, Category } from '../types'
import { CATEGORIES } from '../types'
import { CampaignCard } from './CampaignCard'

type CampaignGridProps = {
  campaigns: Campaign[]
  onSelect: (id: string) => void
}

export function CampaignGrid({ campaigns, onSelect }: CampaignGridProps) {
  const [filter, setFilter] = useState<Category | 'All'>('All')
  const visible =
    filter === 'All'
      ? campaigns
      : campaigns.filter((campaign) => campaign.category === filter)

  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] tracking-[0.22em] text-gold uppercase">
            Open raises
          </p>
          <h2 className="mt-1 font-display text-3xl text-cream">The ledger</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {(['All', ...CATEGORIES] as const).map((item) => {
            const active = filter === item
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-sm border px-3 py-1.5 text-[11px] tracking-[0.14em] uppercase transition ${
                  active
                    ? 'border-gold/50 bg-gold/10 text-gold'
                    : 'border-line text-fog hover:text-cream'
                }`}
              >
                {item}
              </button>
            )
          })}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="border border-dashed border-line px-6 py-16 text-center text-fog">
          No campaigns in this category yet.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
          {visible.map((campaign) => (
            <CampaignCard
              key={campaign.id}
              campaign={campaign}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </section>
  )
}
