---
title: "Launch rules"
description: "The exact rules behind a launch on zordinals.run: collection labels, Verified collections, phases and codes, launch types, token campaigns and refunds."
---

For creators and developers who want the details. The short way is [Launch a collection](/docs-zerdinals-and-zrunes/protocols/creator-launches/).

## Labels

| Label | What it proves |
| --- | --- |
| **Verified collection** | Every item was made with the parent of the collection. Anyone can check it on Zcash. |
| **Verification pending** | Launched as Verified, but no item has been proven yet. |
| **ZRC-721 collection (legacy)** | Follows the older [ZRC-721 rules](/docs-zerdinals-and-zrunes/understand/collections/#zrc-721-collections). |
| **Unverified collection** | Grouped by this launch only. That is not a warning, just no proof. |

## How a Verified collection mints

The collection has a parent, one Zordinal that stands for it. Each new item spends the parent and gives it straight back
in the same transaction. That is the proof.

<figure class="zz-block">
  <div class="zz-flow">
    <ul aria-label="Goes in">
      <li><strong>The mint</strong><span>paid by the buyer</span></li>
      <li class="zz-kept"><strong>The parent</strong><span>held by our signer</span></li>
    </ul>
    <p>One transaction</p>
    <ul aria-label="Comes out">
      <li class="zz-new"><strong>The new item</strong><span>for the buyer</span></li>
      <li class="zz-kept"><strong>The parent again</strong><span>unchanged</span></li>
    </ul>
  </div>
  <figcaption>The parent goes in and comes straight back out. The item is created next to it.</figcaption>
</figure>

**While your collection mints, our signer holds the parent.** Otherwise nothing could mint while you are offline. Tick
**Verified on-chain collection** in Mint settings, name a parent or ask for a new one, and give the address it returns
to.

- The signer can use the parent only to mint an item, or to send it back to your address.
- The parent never pays fees. You add a small reserve for its way back.
- You set how many members it may mint.
- **Return parent to me** on your launch page brings it back. It waits while an order is open.

Do you want to keep the parent in your own wallet? Then launch as an Unverified collection.

If an item arrives but its membership cannot be proven, the buyer keeps the item and the order is checked by hand.

## Phases

Each phase has its own time, price and limit per wallet. The server decides who may mint when somebody reserves. If it
cannot check, it refuses. It never opens a closed phase to everyone.

**Allowlist.** One line for each address, or `address,number`. Only the fingerprint of the list is public. After the
launch it is fixed.

**Holders.** The minting address must hold one of these:

- a number of Zordinals of a collection,
- a number of items of a ZRC-721 collection,
- an amount of one ZRune.

A ZRC-20 balance cannot be used.

**Signed code.** Your wallet signs a code, which begins with `zlac1`. It works once, or up to a number you set, and you
can tie it to one address. If a buyer does not pay, the code can be used again. A new revision needs new codes.

You add holder and code phases on the phases page of your project before it is sealed.

## What you can launch

| Type | Today |
| --- | --- |
| One of one, fixed collection, delayed reveal | Yes |
| Limited edition | Yes, up to its size |
| Open edition, mint on demand | Yes, until the end you set |
| ZRC-721 campaign | Yes, with the legacy label |
| ZRC-20 campaign | Yes, for a token that exists |
| ZRune campaign | Yes, for a ZRune that you etched and that is still open |
| Items you already inscribed | Not yet |
| Airdrop | Not yet |
| Private items (NFPT) | Not yet |

**Delayed reveal** hides names and traits until after the mint. You commit to them at the launch, so they cannot be
swapped. The picture itself is public as soon as it is minted.

## Token campaigns

You sell mints of a token that already exists. The same 18% share applies.

- **ZRC-20:** you choose the reading, `zord` or `zecscriptions`, and the amount of each mint. The mint counts when that
  reading gives the amount to the buyer.
- **ZRune:** everyone on Zcash shares the public limit. The mint counts when the units are at the address of the buyer.

If the protocol does not count a mint, the buyer gets the full price back.

## The money

- The share is the price times 18%, rounded down for each item. The rest of the rounding is yours.
- There is no extra creation fee.
- Refunds go only to the address that paid. If it is not known, the money is held, never sent to a guess.
- A launch sealed under earlier terms keeps them: 15% and the creation fee. New buyers need a new revision.

## Large items

An item over 960 bytes takes several transactions, up to 64 for the largest. It is delivered with the last one.

## Next

- [Collections](/docs-zerdinals-and-zrunes/understand/collections/)
- [Collections v1 specification](/docs-zerdinals-and-zrunes/protocols/collections-v1/)
- [What works today](/docs-zerdinals-and-zrunes/start/status/)
