# Fan Pot ⚽

**Tether Developers Cup — WDK track.** A self-custodial group-tipping wallet for
matchday watch parties. Every fan holds their own keys; Fan Pot never touches
a private key or runs a backend custodian.

## The idea

Start a "pot" for tonight's match, share the pot code with friends, and tip
in real time as the game happens. At full time, the pot creator sends the
payout in one transaction — split to a player's charity wallet, a friend, or
wherever the group decides.

Everything is signed locally by each fan's own [WDK](https://wdk.tether.io)
wallet. Fan Pot itself is stateless — it never sees a seed phrase, and holds
no funds of its own.

## Track: WDK (Wallets)

- `@tetherto/wdk` core + `@tetherto/wdk-wallet-evm` for self-custodial EVM
  accounts (Sepolia testnet).
- Wallet creation happens entirely client-side: `WDK.getRandomSeedPhrase()`
  generates the mnemonic in the browser, shown to the user as their "Squad
  Sheet" — a numbered 12-word team sheet, never sent anywhere.
- Every tip and payout is a real signed transaction via
  `account.sendTransaction(...)`, confirmed on Sepolia.

## Running it

```bash
npm install
npm run dev
```

Open http://localhost:3000. On first load you get a fresh wallet and a
12-word seed phrase (tap Reveal to see it — that's your "Squad Sheet"). To
send a real tip, fund that address with Sepolia testnet ETH, e.g. from
https://sepolia-faucet.pk910.de or https://cloud.google.com/application/web3/faucet/ethereum/sepolia.

To create a pot: pick a crest, name the pot, hit **Kick off**. Share the pot
code with friends — they open the app, hit **Join a pot**, enter the code.
Everyone tips from their own wallet; the pot creator triggers the payout
once the match ends.

## What is demo-only (and why)

- **Seed phrase in localStorage.** Keeps the flow reproducible during a live
  demo. A production version would use hardware-backed key storage (secure
  enclave / passkey-wrapped) instead.
- **Pot state in localStorage, not a shared backend.** This runs same-origin,
  so multiple browser tabs on one machine demonstrate the multi-fan flow
  without standing up infrastructure for the hackathon deadline. Every
  contribution is still individually signed by each fan's own wallet.

## Stack

Next.js (App Router) + `@tetherto/wdk` + `@tetherto/wdk-wallet-evm`, on
Ethereum Sepolia testnet.
