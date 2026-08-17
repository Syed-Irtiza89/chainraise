export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-fog md:flex-row md:items-center md:justify-between">
        <p>ChainRaise — educational demo. Not financial advice.</p>
        <p className="font-mono text-xs">
          UI + <span className="text-gold">contracts/CrowdFund.sol</span> · not
          deployed to mainnet
        </p>
      </div>
    </footer>
  )
}
