---
title: Get a block number
description: Claim the number of a Zcash block as your own Zordinal. The first claim that Zcash completes wins.
---

A block number is a Zordinal with a short text, such as `1500000.zkmap`. There is one winner for each block: the first
claim that Zcash completes.

[Open the map](https://zordinals.run/explore/zkmap)

## Three steps

1. **Pick blocks on the map.** Or type them under **Add by number**: `0, 7, 100-124`.
2. **Enter your address.** It must start with `t1`. It gets every number you win.
3. **Pay** from any Zcash wallet, or sign with a connected one.

You can pick up to 1,000 blocks. Each payment covers up to 24 of them.

## What the map shows

<div class="zz-screens">
  <img src="/docs-zerdinals-and-zrunes/screenshots/zkmap-pick.webp" width="780" height="1560" loading="lazy" alt="The map on a phone: grey blocks are claimed, green blocks are available, and block 125 is selected" />
</div>

| On the map | Can you win it? |
| --- | --- |
| **Available** | Yes. Nobody had it when the map was last read. |
| **Pending** | Maybe. Someone else is already trying. |
| **Not yet checked** | Maybe. The map has not read this block yet. |
| **Claimed** | No. A second claim costs fees and does not win. |
| **Not mined** | No. The block does not exist yet. |
| **Not claimable** | No. Tap the block to see why. |

Picking a block does not reserve it. Someone else can still be faster.

## Did you win?

The order page has one result for each number.

| Result | What it means |
| --- | --- |
| **Pending verification** | Zcash has not decided yet. |
| **Claim accepted** | You won. The number is yours. |
| **Lost to an earlier claim** | Someone was faster. You keep the Zordinal, but it is not the block number. |

If a number is already taken when your payment arrives, it is not written, and
[the unused ZEC goes back](/docs-zerdinals-and-zrunes/create/pay-with-any-wallet/#where-unused-zec-goes).

## Without a mouse

The arrow keys move between blocks. Space or Enter picks one. Below the map, **List of blocks** shows the same
blocks as a list.

## Read next

- [Fees and confirmation](/docs-zerdinals-and-zrunes/create/fees/)
- [The exact rules](/docs-zerdinals-and-zrunes/protocols/zkmap/)
