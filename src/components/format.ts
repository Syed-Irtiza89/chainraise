import type { Campaign, CampaignStatus, Contribution } from '../types'

export function formatEth(value: number): string {
  return value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  })
}

export function deadlineMs(deadline: string): number {
  return new Date(`${deadline}T23:59:59`).getTime()
}

export function isExpired(deadline: string): boolean {
  return Date.now() > deadlineMs(deadline)
}

export function daysLeft(deadline: string): number {
  const remaining = deadlineMs(deadline) - Date.now()
  return Math.max(0, Math.ceil(remaining / 86_400_000))
}

export function progressPct(raisedEth: number, goalEth: number): number {
  if (goalEth <= 0) return 0
  return Math.min(100, (raisedEth / goalEth) * 100)
}

export function uniqueBackerCount(contributions: Contribution[]): number {
  return new Set(contributions.map((item) => item.from.toLowerCase())).size
}

export function campaignStatus(campaign: Campaign): CampaignStatus {
  const funded = campaign.raisedEth >= campaign.goalEth
  if (!isExpired(campaign.deadline)) return 'live'
  return funded ? 'funded' : 'unmet'
}

export function statusLabel(status: CampaignStatus): string {
  if (status === 'live') return 'Live'
  if (status === 'funded') return 'Goal met'
  return 'Unmet'
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function todayIsoDate(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}
