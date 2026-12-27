---
title: Transparent and shielded
description: "Zcash has public and private addresses. Zordinals and ZRunes need a public one. What happens if you send them to a private address, and how to avoid it."
---

Zcash has two kinds of addresses. **Transparent** ones are public, like Bitcoin. **Shielded** ones are private. Zordinals,
ZRunes and ZRC-20 tokens live only at transparent addresses.

:::danger[Never send them to a shielded address]
Nobody can bring them back, not even you.
:::

## Which address works

| Address | For Zordinals and tokens? |
| --- | --- |
| Starts with `t1` or `t3` | **Yes** |
| Starts with `u1` | Only if it has a transparent part. The site checks that for you. |
| Starts with `zs1` | **No** |

You can **pay** from any address, also from a shielded wallet or an exchange. Only the address that receives the item must
be transparent.

## What happens if one goes to a shielded address

| What it was | What happens |
| --- | --- |
| **Zordinal** | It still exists, with its page and history. It is marked **shielded, untrackable**, and nobody can show who owns it any more. |
| **ZRunes** | Burned. They are gone. |
| **ZRC-20** | Counted as shielded. They cannot be moved as tokens again. |

Sending the ZEC back to a transparent address does not undo it.

<figure class="zz-block">
  <p class="zz-split-head">You spend the coin with the item. Where does it go?</p>
  <ul class="zz-ends">
    <li class="zz-new"><span>To a transparent address</span><strong>It moves there</strong></li>
    <li class="zz-kept"><span>Only to a shielded address</span><strong>Shielded, untrackable</strong></li>
    <li class="zz-gone"><span>To neither</span><strong>Burned, it is gone</strong></li>
  </ul>
  <figcaption>With several transparent addresses, the item goes to the first one.</figcaption>
</figure>

It happens often. On 30 August 2026, 15,388 of 112,814 inscriptions had ended this way, about one in seven.

## Stay safe

1. **Use one address only for your items**, and another one for spending ZEC.
2. **Look before you spend.** One coin can carry hundreds of inscriptions, and they all move together.
3. **Do not use "shield my funds"** in a wallet that holds Zordinals at the same address.

[Protect your items](/docs-zerdinals-and-zrunes/own/protect/)

## Is it private?

No. What you own, buy and sell here is public forever. For private payments, use shielded ZEC in a separate wallet.

## What the site can read

| Part of a transaction | Public? |
| --- | --- |
| Transparent addresses, amounts, inscriptions and ZRunes | Yes |
| Shielded sender, receiver, amount and memo | No |
| The network fee | Yes, always |

- For a shielded address the site says that it cannot be read. That does not mean it is empty.
- While the site is still reading new blocks, an empty result means "not found yet". See [what an empty result means](/docs-zerdinals-and-zrunes/verify/coverage/).

## For developers

The exact rules are in the [Zordinals](/docs-zerdinals-and-zrunes/protocols/zerdinals-v1/) and [ZRunes](/docs-zerdinals-and-zrunes/protocols/zrunes-v1/)
specifications. ZRC-20 supply always adds up as `minted = circulating + burned + shielded`. Why everything is built on
public data: [the ordinality decision](/docs-zerdinals-and-zrunes/protocols/ordinality/).

## Next

- [Safety in sixty seconds](/docs-zerdinals-and-zrunes/start/safety/)
- [Send a Zordinal](/docs-zerdinals-and-zrunes/own/send-a-zerdinal/)
