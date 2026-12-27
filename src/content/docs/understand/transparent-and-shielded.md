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

<figure class="zz-figure">
<svg viewBox="0 0 480 356" role="img" aria-labelledby="figure-outcomes-title" aria-describedby="figure-outcomes-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="figure-outcomes-title">What happens to an item when you spend the coin that carries it</title>
  <desc id="figure-outcomes-desc">You spend the coin that carries the item. Does any of it go to a transparent address? If yes, the item moves there. If no: does any of it go to a shielded address? If yes, the item is shielded and nobody can track it. If no, it is burned and gone.</desc>
  <rect x="12" y="8" width="456" height="44" fill="var(--zz-diagram-panel)" stroke="var(--zz-diagram-rule)" />
  <text x="30" y="36" font-family="inherit" font-size="17" fill="var(--zz-diagram-ink)">You spend the coin with the item</text>
  <g stroke="var(--zz-diagram-rule)" stroke-width="1.5" fill="none">
    <path d="M146 52 V74" />
    <path d="M140 66 L146 75 L152 66" />
  </g>

  <rect x="12" y="78" width="268" height="70" fill="var(--zz-diagram-panel)" stroke="var(--zz-diagram-rule)" />
  <g font-family="inherit" font-size="17" fill="var(--zz-diagram-ink)">
    <text x="30" y="108">Does any of it go to a</text>
    <text x="30" y="130">transparent address?</text>
  </g>
  <g stroke="var(--zz-diagram-move)" stroke-width="1.5" fill="none">
    <path d="M280 113 H296" />
    <path d="M289 107 L298 113 L289 119" />
  </g>
  <text x="290" y="72" text-anchor="middle" font-family="inherit" font-size="14" fill="var(--zz-diagram-muted)">yes</text>
  <rect x="300" y="78" width="168" height="70" fill="none" stroke="var(--zz-diagram-move)" />
  <text x="316" y="108" font-family="inherit" font-size="17" fill="var(--zz-diagram-ink)">It moves</text>
  <text x="316" y="130" font-family="inherit" font-size="15" fill="var(--zz-diagram-muted)">to that address</text>

  <g stroke="var(--zz-diagram-rule)" stroke-width="1.5" fill="none">
    <path d="M146 148 V174" />
    <path d="M140 166 L146 175 L152 166" />
  </g>
  <text x="156" y="167" font-family="inherit" font-size="14" fill="var(--zz-diagram-muted)">no</text>

  <rect x="12" y="178" width="268" height="70" fill="var(--zz-diagram-panel)" stroke="var(--zz-diagram-rule)" />
  <g font-family="inherit" font-size="17" fill="var(--zz-diagram-ink)">
    <text x="30" y="208">Does any of it go to a</text>
    <text x="30" y="230">shielded address?</text>
  </g>
  <g stroke="var(--zz-diagram-shielded)" stroke-width="1.5" fill="none">
    <path d="M280 213 H296" />
    <path d="M289 207 L298 213 L289 219" />
  </g>
  <text x="290" y="172" text-anchor="middle" font-family="inherit" font-size="14" fill="var(--zz-diagram-muted)">yes</text>
  <rect x="300" y="178" width="168" height="70" fill="none" stroke="var(--zz-diagram-shielded)" />
  <text x="316" y="208" font-family="inherit" font-size="17" fill="var(--zz-diagram-ink)">Shielded,</text>
  <text x="316" y="230" font-family="inherit" font-size="17" fill="var(--zz-diagram-ink)">untrackable</text>

  <g stroke="var(--zz-diagram-burn)" stroke-width="1.5" fill="none">
    <path d="M146 248 V313 H296" />
    <path d="M289 307 L298 313 L289 319" />
  </g>
  <text x="156" y="267" font-family="inherit" font-size="14" fill="var(--zz-diagram-muted)">no</text>
  <rect x="300" y="278" width="168" height="70" fill="none" stroke="var(--zz-diagram-burn)" />
  <text x="316" y="308" font-family="inherit" font-size="17" fill="var(--zz-diagram-ink)">Burned</text>
  <text x="316" y="330" font-family="inherit" font-size="15" fill="var(--zz-diagram-muted)">it is gone</text>

</svg>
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
