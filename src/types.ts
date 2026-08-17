export const STORAGE_KEY = 'chainraise.v1'

export const CATEGORIES = [
  'Climate',
  'Infrastructure',
  'Public Goods',
  'Research',
] as const

export type Category = (typeof CATEGORIES)[number]

export const COVER_PRESETS = [
  { emoji: '☀️', color: '#c2410c' },
  { emoji: '⬡', color: '#b45309' },
  { emoji: '◎', color: '#92400e' },
  { emoji: '▲', color: '#9a3412' },
  { emoji: '◈', color: '#a16207' },
  { emoji: '◉', color: '#7c2d12' },
] as const

export type CoverPreset = (typeof COVER_PRESETS)[number]

export type Contribution = {
  id: string
  from: string
  amountEth: number
  txHash: string
  timestamp: string
}

export type Campaign = {
  id: string
  title: string
  blurb: string
  goalEth: number
  raisedEth: number
  deadline: string
  category: Category
  coverEmoji: string
  coverColor: string
  creator: string
  createdAt: string
  contributions: Contribution[]
}

export type WalletSession = {
  address: string
  balanceEth: number
  isDemo: boolean
}

export type PersistedState = {
  wallet: WalletSession | null
  campaigns: Campaign[]
}

export type AppView =
  | { page: 'browse' }
  | { page: 'create' }
  | { page: 'detail'; id: string }

export type CampaignStatus = 'live' | 'funded' | 'unmet'

export type NewCampaignInput = {
  title: string
  blurb: string
  goalEth: number
  deadline: string
  category: Category
  coverEmoji: string
  coverColor: string
}
