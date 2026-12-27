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
<svg viewBox="0 0 480 400" role="img" aria-labelledby="figure-outcomes-title" aria-describedby="figure-outcomes-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="figure-outcomes-title">The three outcomes when an asset-bearing output is spent</title>
  <desc id="figure-outcomes-desc">A decision flow. An asset-bearing output is spent. First question: does the spending transaction have a transparent output that is not an OP_RETURN? If yes, the asset moves to the first such output. If no, second question: does the transaction have a shielded bundle? If yes, the asset becomes shielded and untrackable and tracking ends permanently. If no, the asset is burned and the record ends there. Both of the second and third outcomes are terminal and permanent.</desc>
  <rect x="12" y="8" width="456" height="44" fill="var(--zz-diagram-panel)" stroke="var(--zz-diagram-rule)" />
  <text x="30" y="36" font-family="inherit" font-size="17" fill="var(--zz-diagram-ink)">An asset-bearing output is spent</text>
  <g stroke="var(--zz-diagram-rule)" stroke-width="1.5" fill="none">
    <path d="M146 52 V74" />
    <path d="M140 66 L146 75 L152 66" />
  </g>

  <rect x="12" y="78" width="268" height="70" fill="var(--zz-diagram-panel)" stroke="var(--zz-diagram-rule)" />
  <g font-family="inherit" font-size="17" fill="var(--zz-diagram-ink)">
    <text x="30" y="108">A transparent output</text>
    <text x="30" y="130">that is not an OP_RETURN?</text>
  </g>
  <g stroke="var(--zz-diagram-move)" stroke-width="1.5" fill="none">
    <path d="M280 113 H296" />
    <path d="M289 107 L298 113 L289 119" />
  </g>
  <text x="290" y="72" text-anchor="middle" font-family="inherit" font-size="14" fill="var(--zz-diagram-muted)">yes</text>
  <rect x="300" y="78" width="168" height="70" fill="none" stroke="var(--zz-diagram-move)" />
  <text x="316" y="108" font-family="inherit" font-size="17" fill="var(--zz-diagram-ink)">It moves</text>
  <text x="316" y="130" font-family="inherit" font-size="15" fill="var(--zz-diagram-muted)">to the first one</text>

  <g stroke="var(--zz-diagram-rule)" stroke-width="1.5" fill="none">
    <path d="M146 148 V174" />
    <path d="M140 166 L146 175 L152 166" />
  </g>
  <text x="156" y="167" font-family="inherit" font-size="14" fill="var(--zz-diagram-muted)">no</text>

  <rect x="12" y="178" width="268" height="70" fill="var(--zz-diagram-panel)" stroke="var(--zz-diagram-rule)" />
  <g font-family="inherit" font-size="17" fill="var(--zz-diagram-ink)">
    <text x="30" y="208">A Sapling, Orchard or</text>
    <text x="30" y="230">Ironwood bundle?</text>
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
  <text x="316" y="330" font-family="inherit" font-size="15" fill="var(--zz-diagram-muted)">the record ends here</text>

  <text x="12" y="382" font-family="inherit" font-size="15" fill="var(--zz-diagram-muted)">The lower two outcomes are terminal and permanent.</text>
</svg>
<figcaption>Is there a transparent output to go to? Then the item moves there, even if a part of the payment is shielded.</figcaption>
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

<figure class="zz-figure">
<svg viewBox="0 0 480 392" role="img" aria-labelledby="figure-visibility-title" aria-describedby="figure-visibility-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="figure-visibility-title">The readable and unreadable halves of a Zcash transaction</title>
  <desc id="figure-visibility-desc">A Zcash transaction is drawn in two panels. The left panel, transparent parts, lists input scripts which carry Zordinal envelopes, output scripts which carry the address and value, and the OP_RETURN output which carries the ZRunestone. An arrow leads from it to the statement that every protocol record is derived from here. The right panel, shielded parts, lists the Sapling bundle, the Orchard bundle, and the Ironwood bundle. An arrow leads from it to the statement that no protocol record is ever derived from here. A note underneath records that the fee paid is public in both cases.</desc>
  <g fill="var(--zz-diagram-muted)" font-family="inherit" font-size="14" letter-spacing="1.4">
    <text x="12" y="20">TRANSPARENT PARTS</text>
    <text x="254" y="20">SHIELDED PARTS</text>
  </g>
  <g fill="var(--zz-diagram-panel)" stroke="var(--zz-diagram-rule)" stroke-width="1">
    <rect x="12" y="32" width="214" height="196" />
    <rect x="254" y="32" width="214" height="196" />
  </g>
  <rect x="12" y="32" width="3" height="196" fill="var(--zz-diagram-move)" stroke="none" />
  <rect x="254" y="32" width="3" height="196" fill="var(--zz-diagram-shielded)" stroke="none" />
  <g font-family="inherit">
    <g fill="var(--zz-diagram-ink)" font-size="17">
      <text x="30" y="66">Input scripts</text>
      <text x="30" y="128">Output scripts</text>
      <text x="30" y="190">OP_RETURN output</text>
      <text x="272" y="66">Sapling bundle</text>
      <text x="272" y="128">Orchard bundle</text>
      <text x="272" y="190">Ironwood bundle</text>
    </g>
    <g fill="var(--zz-diagram-muted)" font-size="15">
      <text x="30" y="86">carry Zordinal envelopes</text>
      <text x="30" y="148">carry address and value</text>
      <text x="30" y="210">carries the ZRunestone</text>
      <text x="272" y="86">spends and outputs</text>
      <text x="272" y="148">actions</text>
      <text x="272" y="210">actions</text>
    </g>
  </g>
  <g stroke="var(--zz-diagram-rule)" stroke-width="1.5" fill="none">
    <path d="M119 228 V262" />
    <path d="M113 254 L119 263 L125 254" />
    <path d="M361 228 V262" />
    <path d="M355 254 L361 263 L367 254" />
  </g>
  <g fill="none" stroke-width="1">
    <rect x="12" y="266" width="214" height="66" stroke="var(--zz-diagram-move)" />
    <rect x="254" y="266" width="214" height="66" stroke="var(--zz-diagram-shielded)" />
  </g>
  <g font-family="inherit" font-size="15" fill="var(--zz-diagram-ink)">
    <text x="30" y="294">Every protocol record</text>
    <text x="30" y="315">is derived from here</text>
    <text x="272" y="294">No protocol record</text>
    <text x="272" y="315">is ever derived here</text>
  </g>
  <text x="12" y="372" font-family="inherit" font-size="15" fill="var(--zz-diagram-muted)">The fee paid is public in both cases.</text>
</svg>
<figcaption>The site reads only the public part of a transaction.</figcaption>
</figure>

| Part of a transaction | Public? |
| --- | --- |
| Transparent addresses, amounts, inscriptions and ZRune instructions | Yes |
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
