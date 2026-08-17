import { useState, type FormEvent } from 'react'
import type { WalletSession } from '../types'
import { formatEth } from './format'
import { Button } from './Button'
import { truncateAddress } from '../wallet'

const PRESETS = [0.1, 0.5, 1, 2] as const

type ContributeFormProps = {
  wallet: WalletSession | null
  disabled: boolean
  lastTxHash: string | null
  onConnect: () => void
  onContribute: (amountEth: number) => void
}

export function ContributeForm({
  wallet,
  disabled,
  lastTxHash,
  onConnect,
  onContribute,
}: ContributeFormProps) {
  const [amount, setAmount] = useState('0.5')
  const [error, setError] = useState<string | null>(null)
  const parsed = Number(amount)

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    setError(null)
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError('Enter an amount greater than zero.')
      return
    }
    if (wallet !== null && parsed > wallet.balanceEth) {
      setError('Insufficient demo balance.')
      return
    }
    onContribute(parsed)
    setAmount('0.5')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-line bg-panel p-5"
    >
      <p className="text-[11px] tracking-[0.22em] text-gold uppercase">
        Contribute
      </p>
      <h3 className="mt-1 font-display text-2xl text-cream">Back this raise</h3>
      <p className="mt-2 text-sm text-fog">
        Funds deduct from your local demo balance. A synthetic transaction hash
        is recorded — nothing is broadcast.
      </p>

      {wallet === null ? (
        <div className="mt-5">
          <Button type="button" onClick={onConnect} className="w-full">
            Connect to contribute
          </Button>
        </div>
      ) : (
        <>
          <p className="mt-4 font-mono text-xs text-fog">
            {truncateAddress(wallet.address)} · {formatEth(wallet.balanceEth)} ETH
            available
          </p>
          <label className="mt-4 block text-[11px] tracking-[0.16em] text-fog uppercase">
            Amount (ETH)
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              disabled={disabled}
              onChange={(event) => setAmount(event.target.value)}
              className="mt-2 w-full rounded-sm border border-line bg-ink px-3 py-2.5 font-mono text-sm text-cream outline-none focus:border-gold/50"
            />
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                disabled={disabled}
                onClick={() => setAmount(String(preset))}
                className="rounded-sm border border-line px-2.5 py-1 font-mono text-xs text-fog hover:border-gold/40 hover:text-gold"
              >
                {preset} ETH
              </button>
            ))}
            <button
              type="button"
              disabled={disabled}
              onClick={() => setAmount(String(wallet.balanceEth))}
              className="rounded-sm border border-line px-2.5 py-1 font-mono text-xs text-fog hover:border-gold/40 hover:text-gold"
            >
              Max
            </button>
          </div>
          {error !== null ? (
            <p className="mt-3 text-sm text-molten">{error}</p>
          ) : null}
          <Button type="submit" disabled={disabled} className="mt-5 w-full">
            {disabled ? 'Raise closed' : 'Confirm contribution'}
          </Button>
        </>
      )}

      {lastTxHash !== null ? (
        <p className="mt-4 break-all border-t border-line pt-4 font-mono text-[11px] text-gold">
          tx {lastTxHash}
        </p>
      ) : null}
    </form>
  )
}
