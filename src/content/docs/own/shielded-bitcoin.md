---
title: The Shielded Bitcoin wallet
description: Create a wallet for private bitcoin transfers, receive, send, back up, and share what you choose.
---

:::caution[You cannot put bitcoin in yet]
On mainnet there is nothing to send, so **Send** is off. You can already create a wallet and an address. To try it, switch
the site to Testnet. Its coins have no value.
:::

## Create it

1. Open **More**, then **Shielded Bitcoin**.
2. Go to **Backup** and press **Create wallet**. Choose a password.
3. Write the **24 words** on paper. You see them once.

Your keys stay in your browser. New device? Press **Restore wallet** and enter the 24 words.

:::danger[Forget this wallet]
This removes it from the browser. Without the 24 words you cannot get it back.
:::

## Receive

Press **Receive** and share the address or the QR code. You get a new address each time, and nobody can see that they belong
together. You can spend a payment 3 blocks after it is accepted.

## Send

1. Once: send a little bitcoin to the **Network fee account**. It pays the Bitcoin fees. Use it for nothing else.
2. Enter the address and the amount in sats. Press **Review**, then confirm.
3. Wait. Your browser makes the proof, which takes 10 to 60 seconds. The first time it also loads about 270 MB.

| You see | It means |
| --- | --- |
| **In the mempool**, **In a block** | It is on its way |
| **Accepted** | Done |
| **Rejected**, **Expired**, **Orphaned** | The amount is back with you. Send again |

One transfer can use two of the payments you received. Need more? Send to yourself first to combine them.

## Show it to somebody

Press **Share**, for example for your accountant. Nobody can spend with it.

| You share | They see |
| --- | --- |
| **One payment** | Only that payment |
| **Everything I receive** | All you received, not what you sent |
| **Everything I send** | All you sent, not what you received |

They paste it into **Check shared text**.

[How it works](/docs-zerdinals-and-zrunes/protocols/shielded-bitcoin/)
