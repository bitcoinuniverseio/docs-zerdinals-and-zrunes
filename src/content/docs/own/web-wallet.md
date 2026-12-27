---
title: The Web Wallet
description: A Zcash wallet inside the site. Nothing to install, works on your phone, and only you hold the keys.
---

Nothing to install, and it works on your phone. Your keys are made in your browser and stay there. We never get them.

## Set it up

1. Press **Connect a wallet**. On a phone it is under **More**.
2. Next to **Web Wallet**, press **Set up**, then **Create Web Wallet**.
3. Choose a password. Nobody can reset it for you.
4. Write the 24 words on paper, in order. They are shown once during setup.

:::danger[The 24 words are your money]
Whoever has them can take everything. If you lose both the words and the password, nobody can help you.
Never type them on another page, and never give them to anyone.
:::

Already have a wallet? Choose **Import Web Wallet** and enter its 12 to 24 words.

## What it can do

| You want to | Good to know |
| --- | --- |
| Inscribe, or send a Zordinal | You see what leaves, the fee and who gets it. Then you enter your password. |
| Create, mint or send ZRunes | Works the same way. |
| Buy or sell on the market | You see the item, the price and all fees before you agree. |
| See your balance | No password needed. |
| Send plain ZEC | Not possible here yet. Another wallet with the same words can, but it [may spend your items too](/docs-zerdinals-and-zrunes/own/protect/). |

Not everything works on every network yet. If something is not ready, the site says so and lets you sign nothing. A
wrong password signs nothing either.

:::caution[Taking a listing down does not cancel it everywhere]
Someone who kept your signed offer can still use it. To end it for good, send the item to yourself.
:::

## Your balance

Open the wallet and press **View balance**. It shows the ZEC on the network you have open.

| You see | It means |
| --- | --- |
| **Free to spend** | Ordinary ZEC. |
| **Holding art or runes** | If you spend it, the item goes with it. |
| **Still checking** | Wait before you spend it. |
| No amount at all | We could not read it. Your money is still there. Press **Refresh** later. |

## Keep it safe

| Do this | Where |
| --- | --- |
| Look at your words again | **Show recovery phrase** |
| Save a backup file. It needs your password to open. | **Export encrypted backup** |
| Bring a backup file back | **Restore backup file** |
| Change the password | **Change password** |
| Lock it in every tab | **Lock wallet** |
| Take it off this device | **Remove wallet**. Your money stays safe if you have the words. |

:::note[Clearing your browser removes the wallet]
Cleared browser data or a new device? Bring the wallet back with your 24 words or the backup file.
:::

<details>
<summary>How the keys are protected</summary>

The words are encrypted with AES-256-GCM. The key comes from your password, with 600,000 rounds of PBKDF2. They are
stored in this browser only. Your public address is stored beside them, unencrypted.

There is one Web Wallet per network. To use other words, remove the current one first.

New wallets have 24 words. Shorter ones work too, but are easier to guess in theory, so the wallet warns you.

</details>
