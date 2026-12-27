---
title: "Launch a collection"
description: "Sell your art on Zcash in three steps: design it, set the price, launch. What you earn, what buyers see, and what happens if something fails."
---

Upload your art, set a price in ZEC, share the link. Launching is free. Each piece is written to Zcash when somebody
buys it.

[Open Launch](https://zordinals.run/launch)

:::note[This is new]
Launches on Zcash mainnet have only just opened. Start with a small collection.
:::

## Three steps

<figure class="zz-figure">
<svg viewBox="0 0 480 204" role="img" aria-labelledby="figure-stages-title" aria-describedby="figure-stages-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="figure-stages-title">The three stages of the launch studio</title>
  <desc id="figure-stages-desc">Three panels in a row joined by arrows. Stage 1, Design: a collection or an edition, from files or layers. Stage 2, Mint settings: price, supply and sale window, allowlist and payouts. Stage 3, Preview and launch: live checks, the fee and your proceeds, then seal and publish. A note underneath says drafts save as you go and launching makes no transaction.</desc>
  <g fill="var(--zz-diagram-muted)" font-family="inherit" font-size="13" letter-spacing="1.3">
    <text x="12" y="20">STAGE 1</text>
    <text x="174" y="20">STAGE 2</text>
    <text x="336" y="20">STAGE 3</text>
  </g>
  <g fill="var(--zz-diagram-panel)" stroke="var(--zz-diagram-rule)" stroke-width="1">
    <rect x="12" y="32" width="132" height="132" />
    <rect x="174" y="32" width="132" height="132" />
    <rect x="336" y="32" width="132" height="132" />
  </g>
  <rect x="12" y="32" width="3" height="132" fill="var(--zz-diagram-move)" />
  <rect x="174" y="32" width="3" height="132" fill="var(--zz-diagram-move)" />
  <rect x="336" y="32" width="3" height="132" fill="var(--zz-diagram-shielded)" />
  <g font-family="inherit" font-size="17" fill="var(--zz-diagram-ink)">
    <text x="26" y="62">Design</text>
    <text x="188" y="62">Mint settings</text>
    <text x="350" y="62">Preview</text>
    <text x="350" y="82">and launch</text>
  </g>
  <g font-family="inherit" font-size="14" fill="var(--zz-diagram-muted)">
    <text x="26" y="96">Collection</text>
    <text x="26" y="116">or edition</text>
    <text x="26" y="136">Files or layers</text>
    <text x="188" y="96">Price, supply</text>
    <text x="188" y="116">Sale window</text>
    <text x="188" y="136">Allowlist</text>
    <text x="188" y="156">Payouts</text>
    <text x="350" y="112">Live checks</text>
    <text x="350" y="132">Fee, proceeds</text>
    <text x="350" y="152">Seal, publish</text>
  </g>
  <g stroke="var(--zz-diagram-rule)" stroke-width="1.5" fill="none">
    <path d="M146 98 H170" />
    <path d="M163 92 L171 98 L163 104" />
    <path d="M308 98 H332" />
    <path d="M325 92 L333 98 L325 104" />
  </g>
  <text x="12" y="192" font-family="inherit" font-size="14" fill="var(--zz-diagram-muted)">Drafts save as you go. Launching makes no transaction.</text>
</svg>
<figcaption>You can go back at any time before you launch.</figcaption>
</figure>

1. **Design.** One picture for each item, layers that the studio combines, or one picture sold as an edition. A file can
   be up to 61,200 bytes.
2. **Mint settings.** Price, number of items, most per wallet, start and end, and who gets paid.
3. **Preview and launch.** The studio shows what is missing and what you earn. After you launch, price and art are fixed
   for everyone who buys.

You need a wallet that can sign messages. Signing here never moves funds.

## What you earn

<figure class="zz-figure">
<svg viewBox="0 0 480 214" role="img" aria-labelledby="figure-fee-title" aria-describedby="figure-fee-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="figure-fee-title">How a 1 ZEC mint price is divided</title>
  <desc id="figure-fee-desc">A bar representing a listed mint price of 1 ZEC. The larger part, 0.82 ZEC, goes to the creator. The smaller part, 0.18 ZEC, is the platform share. Below the bar, a separate dashed box reads: network fees and postage, paid on top, shown before you pay.</desc>
  <text x="12" y="22" font-family="inherit" font-size="15" fill="var(--zz-diagram-muted)">Listed mint price: 1 ZEC</text>
  <rect x="12" y="34" width="374" height="48" fill="var(--zz-diagram-move)" />
  <rect x="386" y="34" width="82" height="48" fill="var(--zz-diagram-shielded)" />
  <g font-family="inherit" font-size="17" fill="var(--zz-diagram-ink)">
    <text x="12" y="108">Creator 0.82 ZEC</text>
    <text x="468" y="108" text-anchor="end">Platform 0.18 ZEC</text>
  </g>
  <g font-family="inherit" font-size="14" fill="var(--zz-diagram-muted)">
    <text x="12" y="128">82%</text>
    <text x="468" y="128" text-anchor="end">18%</text>
  </g>
  <rect x="12" y="148" width="456" height="52" fill="none" stroke="var(--zz-diagram-rule)" stroke-dasharray="5 4" />
  <text x="28" y="171" font-family="inherit" font-size="15" fill="var(--zz-diagram-ink)">+ Network fees and postage</text>
  <text x="28" y="190" font-family="inherit" font-size="14" fill="var(--zz-diagram-muted)">Paid on top, shown before you pay</text>
</svg>
<figcaption>Buyers pay network fees on top and see them before they pay.</figcaption>
</figure>

You keep **82%** of the mint price, and the platform share is 18%. You are paid after the item has arrived, not at the
moment of the sale. A free mint has no share. Later sales have none either: [the market has its own
fee](/docs-zerdinals-and-zrunes/market/buying-and-selling/).

## Who can buy

| Choose | Who can mint |
| --- | --- |
| **Public** | Everyone |
| **Allowlist** | Addresses on your list |
| **Holders** | People who hold a certain collection or ZRune |
| **Signed code** | People you give a code to |

You can open with an allowlist and continue with a public mint.

## What your buyer sees

<figure class="zz-figure">
<svg viewBox="0 0 480 150" role="img" aria-labelledby="figure-mint-title" aria-describedby="figure-mint-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="figure-mint-title">The steps a collector sees during a mint</title>
  <desc id="figure-mint-desc">Six steps in two rows. Reserved, invoice, payment seen. Then payment confirmed, inscribing, delivered. After delivery the creator is paid and the order is complete. Any item not delivered is refunded in full to the address that paid.</desc>
  <g fill="var(--zz-diagram-panel)" stroke="var(--zz-diagram-rule)" stroke-width="1">
    <rect x="12" y="12" width="140" height="40" />
    <rect x="170" y="12" width="140" height="40" />
    <rect x="328" y="12" width="140" height="40" />
    <rect x="12" y="72" width="140" height="40" />
    <rect x="170" y="72" width="140" height="40" />
  </g>
  <rect x="328" y="72" width="140" height="40" fill="none" stroke="var(--zz-diagram-move)" stroke-width="1.5" />
  <g font-family="inherit" font-size="14" fill="var(--zz-diagram-ink)">
    <text x="24" y="37">1 · Reserved</text>
    <text x="182" y="37">2 · Invoice</text>
    <text x="340" y="37">3 · Payment seen</text>
    <text x="24" y="97">4 · Confirmed</text>
    <text x="182" y="97">5 · Inscribing</text>
    <text x="340" y="97">6 · Delivered</text>
  </g>
  <g stroke="var(--zz-diagram-rule)" stroke-width="1.5" fill="none">
    <path d="M152 32 H168" />
    <path d="M310 32 H326" />
    <path d="M152 92 H168" />
    <path d="M310 92 H326" />
  </g>
  <text x="12" y="138" font-family="inherit" font-size="14" fill="var(--zz-diagram-muted)">Then the creator is paid. Anything not delivered is refunded in full.</text>
</svg>
<figcaption>The order page always shows the real state on Zcash.</figcaption>
</figure>

Price, fees, total and the refund rule come first. Then the buyer pays with any Zcash wallet, by QR code or link.

## If something goes wrong

| What happened | What it means |
| --- | --- |
| An item could not be delivered | The buyer gets the full price back at the address that paid. You are not paid for it. |
| You want to stop for a while | Pause the launch. Paid orders still finish. |
| Price or art is wrong | Make a new revision. What was already sold stays as it was. |
| A buyer did not pay in time | Nothing is charged, and the item is free again. |

## Next

- [Launch rules: Verified collections, phases, types](/docs-zerdinals-and-zrunes/protocols/launch-rules/)
- [Fees and confirmation](/docs-zerdinals-and-zrunes/create/fees/)
- [Pay with any wallet](/docs-zerdinals-and-zrunes/create/pay-with-any-wallet/)
