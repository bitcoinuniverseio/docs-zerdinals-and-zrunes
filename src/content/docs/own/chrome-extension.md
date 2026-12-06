---
title: Browser extensions and Zordinals Companion
description: What Zordinals Companion does, how it stays non-custodial, and current signing status for browser extensions such as Noir Wallet.
---

## Zordinals Companion (Chrome Extension)

**Zordinals Companion** is the first-party Manifest V3 Chrome extension for `zordinals.run`. It runs as a non-custodial side panel and context-menu companion that lets you:

- **Inspect** Zordinals inscription IDs, Zcash transparent addresses, transactions, block heights, ZkMap claims, ZRC-20 tickers, ZRune IDs, and official `zordinals.run` links (including from the active browser tab).
- **Watch** targets across sessions with network isolation (Mainnet vs. Testnet) and configurable desktop notification **quiet hours**.
- **Continue** saved orders and workflows back on `https://zordinals.run` without creating duplicate payable intents.

Zordinals Companion **never** stores seed phrases or private keys, never injects remote scripts, never signs Zcash transactions, and restricts host permissions strictly to `https://zordinals.run/*`.

## Signing capability and Noir Wallet

Today, Zordinals inscription, ZRune, and marketplace transaction signing is handled either through the built-in [Web Wallet](/docs-zerdinals-and-zrunes/own/web-wallet/) (encrypted in your browser) or through the walletless service-invoice path ([Pay with any wallet](/docs-zerdinals-and-zrunes/create/pay-with-any-wallet/)).

Browser extension wallets such as **Noir Wallet** can pay standard Zcash invoices, but external Chrome extension protocol signing for `zordinals.run` is not yet qualified or enabled. See [Signing availability](/docs-zerdinals-and-zrunes/create/signing-availability/) for current operation-by-operation readiness.
