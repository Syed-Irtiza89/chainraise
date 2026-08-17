import { useEffect, useMemo, useState } from 'react'
import type {
  AppView,
  Campaign,
  NewCampaignInput,
  PersistedState,
  WalletSession,
} from './types'
import { STORAGE_KEY } from './types'
import { connectWallet, generateTxHash, roundEth } from './wallet'
import { CampaignDetail } from './components/CampaignDetail'
import { CampaignGrid } from './components/CampaignGrid'
import { CreateCampaign } from './components/CreateCampaign'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { campaignStatus, uniqueBackerCount } from './components/format'
import { SEED_CAMPAIGNS } from './components/seed'

function loadState(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return null
    const parsed = JSON.parse(raw) as PersistedState
    if (!Array.isArray(parsed.campaigns)) return null
    return parsed
  } catch {
    return null
  }
}

function readInitialState(): PersistedState {
  return loadState() ?? { wallet: null, campaigns: SEED_CAMPAIGNS }
}

export default function App() {
  const initial = useMemo(readInitialState, [])
  const [wallet, setWallet] = useState<WalletSession | null>(initial.wallet)
  const [campaigns, setCampaigns] = useState<Campaign[]>(initial.campaigns)
  const [view, setView] = useState<AppView>({ page: 'browse' })
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [lastTxHash, setLastTxHash] = useState<string | null>(null)

  useEffect(() => {
    const payload: PersistedState = { wallet, campaigns }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  }, [wallet, campaigns])

  const totals = useMemo(() => {
    const live = campaigns.filter((item) => campaignStatus(item) === 'live').length
    const raised = campaigns.reduce((sum, item) => sum + item.raisedEth, 0)
    const backers = uniqueBackerCount(
      campaigns.flatMap((item) => item.contributions),
    )
    return { live, raised, backers }
  }, [campaigns])

  const selected =
    view.page === 'detail'
      ? campaigns.find((item) => item.id === view.id)
      : undefined

  async function handleConnect(): Promise<void> {
    setBusy(true)
    setNotice(null)
    try {
      const session = await connectWallet(wallet)
      setWallet(session)
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Could not connect a wallet.'
      setNotice(message)
    } finally {
      setBusy(false)
    }
  }

  function handleDisconnect(): void {
    setWallet(null)
    setLastTxHash(null)
  }

  function handleCreate(input: NewCampaignInput): void {
    if (wallet === null) return
    const campaign: Campaign = {
      id: crypto.randomUUID(),
      title: input.title,
      blurb: input.blurb,
      goalEth: input.goalEth,
      raisedEth: 0,
      deadline: input.deadline,
      category: input.category,
      coverEmoji: input.coverEmoji,
      coverColor: input.coverColor,
      creator: wallet.address,
      createdAt: new Date().toISOString(),
      contributions: [],
    }
    setCampaigns((prev) => [campaign, ...prev])
    setLastTxHash(null)
    setView({ page: 'detail', id: campaign.id })
  }

  function handleContribute(campaignId: string, amountEth: number): void {
    if (wallet === null) return
    const campaign = campaigns.find((item) => item.id === campaignId)
    if (campaign === undefined || campaignStatus(campaign) !== 'live') return
    if (amountEth > wallet.balanceEth) {
      setNotice('Insufficient demo balance.')
      return
    }

    const txHash = generateTxHash()
    setWallet({
      ...wallet,
      balanceEth: roundEth(wallet.balanceEth - amountEth),
    })
    setCampaigns((prev) =>
      prev.map((item) => {
        if (item.id !== campaignId) return item
        return {
          ...item,
          raisedEth: roundEth(item.raisedEth + amountEth),
          contributions: [
            {
              id: crypto.randomUUID(),
              from: wallet.address,
              amountEth: roundEth(amountEth),
              txHash,
              timestamp: new Date().toISOString(),
            },
            ...item.contributions,
          ],
        }
      }),
    )
    setLastTxHash(txHash)
    setNotice(null)
  }

  return (
    <div className="grain min-h-dvh bg-void text-cream">
      <Header
        view={view}
        wallet={wallet}
        busy={busy}
        onBrowse={() => {
          setView({ page: 'browse' })
          setLastTxHash(null)
        }}
        onCreate={() => {
          setView({ page: 'create' })
          setLastTxHash(null)
        }}
        onConnect={() => {
          void handleConnect()
        }}
        onDisconnect={handleDisconnect}
      />

      {notice !== null ? (
        <div className="border-b border-molten/30 bg-molten/10 px-5 py-2 text-center text-sm text-molten">
          {notice}
        </div>
      ) : null}

      {view.page === 'browse' ? (
        <>
          <Hero
            campaignCount={totals.live}
            totalRaised={totals.raised}
            totalBackers={totals.backers}
            onBrowse={() => {
              document.getElementById('ledger')?.scrollIntoView({ behavior: 'smooth' })
            }}
            onCreate={() => setView({ page: 'create' })}
          />
          <div id="ledger">
            <CampaignGrid
              campaigns={campaigns}
              onSelect={(id) => {
                setLastTxHash(null)
                setView({ page: 'detail', id })
              }}
            />
          </div>
        </>
      ) : null}

      {view.page === 'create' ? (
        <CreateCampaign
          wallet={wallet}
          onConnect={() => {
            void handleConnect()
          }}
          onCreate={handleCreate}
          onCancel={() => setView({ page: 'browse' })}
        />
      ) : null}

      {view.page === 'detail' && selected !== undefined ? (
        <CampaignDetail
          campaign={selected}
          wallet={wallet}
          lastTxHash={lastTxHash}
          onBack={() => {
            setView({ page: 'browse' })
            setLastTxHash(null)
          }}
          onConnect={() => {
            void handleConnect()
          }}
          onContribute={(amountEth) => handleContribute(selected.id, amountEth)}
        />
      ) : null}

      {view.page === 'detail' && selected === undefined ? (
        <div className="mx-auto max-w-6xl px-5 py-20 text-fog">
          Campaign not found.{' '}
          <button
            type="button"
            className="text-gold underline"
            onClick={() => setView({ page: 'browse' })}
          >
            Return to the ledger
          </button>
        </div>
      ) : null}

      <Footer />
    </div>
  )
}
