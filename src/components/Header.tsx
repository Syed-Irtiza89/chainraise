import type { ReactNode } from 'react'
import { Hexagon, Plus } from 'lucide-react'
import type { AppView, WalletSession } from '../types'
import { WalletButton } from './WalletButton'

type HeaderProps = {
  view: AppView
  wallet: WalletSession | null
  busy: boolean
  onBrowse: () => void
  onCreate: () => void
  onConnect: () => void
  onDisconnect: () => void
}

export function Header({
  view,
  wallet,
  busy,
  onBrowse,
  onCreate,
  onConnect,
  onDisconnect,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-void/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <button
          type="button"
          onClick={onBrowse}
          className="flex items-center gap-2.5 text-left"
        >
          <span className="flex size-9 items-center justify-center rounded-sm border border-gold/30 bg-gold/10 text-gold">
            <Hexagon className="size-5" strokeWidth={1.75} />
          </span>
          <span>
            <span className="block font-display text-lg leading-none tracking-wide text-cream">
              ChainRaise
            </span>
            <span className="mt-1 block text-[10px] tracking-[0.22em] text-gold uppercase">
              Capital, coordinated
            </span>
          </span>
        </button>

        <nav className="flex items-center gap-1">
          <NavLink active={view.page === 'browse'} onClick={onBrowse}>
            Campaigns
          </NavLink>
          <NavLink active={view.page === 'create'} onClick={onCreate}>
            <Plus className="size-3.5" />
            <span className="hidden sm:inline">Launch</span>
          </NavLink>
        </nav>

        <WalletButton
          wallet={wallet}
          busy={busy}
          onConnect={onConnect}
          onDisconnect={onDisconnect}
        />
      </div>
    </header>
  )
}

function NavLink({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-2 text-sm transition ${
        active ? 'text-gold' : 'text-fog hover:text-cream'
      }`}
    >
      {children}
    </button>
  )
}
