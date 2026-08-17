import type { WalletSession } from './types'

export const DEMO_ADDRESS = '0xDEM0cafef00d00000000000000000000b4lance'
export const DEMO_STARTING_ETH = 10

type EthereumProvider = {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>
}

function getEthereum(): EthereumProvider | undefined {
  if (!('ethereum' in window)) return undefined
  const { ethereum } = window as Window & { ethereum?: EthereumProvider }
  return ethereum
}

export function hasInjectedProvider(): boolean {
  return getEthereum() !== undefined
}

export function truncateAddress(address: string): string {
  if (address.startsWith('0xDEMO') || address.startsWith('0xDEM0')) {
    return '0xDEMO...b4lance'
  }
  if (address.length < 12) return address
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export function generateTxHash(): string {
  const bytes = new Uint8Array(32)
  crypto.getRandomValues(bytes)
  return `0x${Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')}`
}

export function roundEth(value: number): number {
  return Math.round(value * 1_000_000) / 1_000_000
}

export async function connectWallet(
  existing: WalletSession | null,
): Promise<WalletSession> {
  const eth = getEthereum()
  if (eth) {
    const result = await eth.request({ method: 'eth_requestAccounts' })
    if (!Array.isArray(result) || typeof result[0] !== 'string' || result[0].length === 0) {
      throw new Error('No accounts returned from the injected wallet.')
    }
    const address = result[0]
    const sameAccount =
      existing !== null && existing.address.toLowerCase() === address.toLowerCase()
    return {
      address,
      balanceEth: sameAccount ? existing.balanceEth : DEMO_STARTING_ETH,
      isDemo: false,
    }
  }

  if (existing?.isDemo) return existing

  return {
    address: DEMO_ADDRESS,
    balanceEth: DEMO_STARTING_ETH,
    isDemo: true,
  }
}
