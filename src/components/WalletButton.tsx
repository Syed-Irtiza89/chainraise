import { Wallet } from 'lucide-react'
import type { WalletSession } from '../types'
import { hasInjectedProvider, truncateAddress } from '../wallet'
import { formatEth } from './format'
import { Button } from './Button'

type WalletButtonProps = {
  wallet: WalletSession | null
  busy: boolean
  onConnect: () => void
  onDisconnect: () => void
}

export function WalletButton({
  wallet,
  busy,
  onConnect,
  onDisconnect,
}: WalletButtonProps) {
  if (wallet === null) {
    return (
      <Button onClick={onConnect} disabled={busy}>
        <Wallet className="size-4" />
        {busy ? 'Connecting…' : hasInjectedProvider() ? 'Connect wallet' : 'Use demo wallet'}
      </Button>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-3 rounded-sm border border-line bg-ink/70 px-3 py-2">
        <span className="size-1.5 rounded-full bg-gold shadow-[0_0_8px_#e8b14a]" />
        <div className="leading-tight">
          <p className="font-mono text-xs text-cream">
            {truncateAddress(wallet.address)}
          </p>
          <p className="text-[11px] text-fog">
            {formatEth(wallet.balanceEth)} ETH
            {wallet.isDemo ? ' · Demo' : ''}
          </p>
        </div>
      </div>
      <Button variant="line" onClick={onDisconnect} className="px-3 py-2 text-xs">
        Disconnect
      </Button>
    </div>
  )
}
