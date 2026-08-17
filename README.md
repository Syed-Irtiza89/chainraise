# ChainRaise

Local demo of a decentralized crowdfunding desk: a React UI plus a sample Solidity contract. **This is not deployed mainnet code.** Do not send real funds, do not treat the UI as a live protocol, and do not assume `contracts/CrowdFund.sol` is audited.

The browser app persists campaigns and a demo wallet in `localStorage` under `chainraise.v1`. If an injected `window.ethereum` provider is present, Connect requests accounts and shows a truncated address. Otherwise it uses a **Demo Wallet** (`0xDEMO…`) with a 10 ETH fake balance. Contributions only move that local balance and append a synthetic transaction hash.

## Run

```bash
npm run dev
```

```bash
npm run build
```

## What the UI covers

- Create a campaign (title, blurb, ETH goal, deadline, category, cover)
- Campaign grid and detail view
- Contribute from the demo balance
- Milestone track at 25 / 50 / 75 / 100% of goal
- Stats: total raised, backers, days left
- Four seeded campaigns on first visit

## Sample contract

`contracts/CrowdFund.sol` is a short educational contract: create a campaign, contribute ETH, withdraw if the goal is met after the deadline, refund if it is not. It is a teaching sketch, not a production system.

## Stack

Vite, React 19, TypeScript, Tailwind CSS v4, lucide-react.
