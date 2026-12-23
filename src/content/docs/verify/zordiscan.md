---
title: Scan
description: "The first-party explorer: what each page shows, where the proof is, and the honesty rules it never breaks when a record is incomplete."
---

## What Scan is

Scan is the explorer inside the product, at `/scan`. It was called ZordiScan
until the Clear Signal release; the address `/zordiscan` still resolves, and so
does every block, transaction and address link under it.

It reads only from Universe-operated Zcash infrastructure: a Zcash node and an
indexer run by the same team, with no third-party chain service anywhere, not
even as a fallback. That is not a convenience claim; it is what makes every figure
on the site checkable against the chain itself.

## How a page is laid out

Every page starts with what a person wants to know: what this is, who holds
it, what happened and when. The proof is on the same page, under **Details**
and **Raw data**, so you can read a record and check it without leaving.

- **Address:** its public ZEC, then what it holds, in tabs for Zordinals,
  Tokens, NFTs and ZRunes. Below that are its transactions, newest first,
  each marked Sent or Received with the amount and the date.
- **Transaction:** a diagram of who paid whom, the fee and the block. Then
  the inscriptions it carries, and every input and output.
- **Block:** the inscriptions and transactions in it, with links to the
  blocks before and after.
- **Zordinal, token, ZRune or collection:** the full record, and the
  transaction behind each step.

## Finding artifacts among the bookkeeping

Most of what is written to this chain is token bookkeeping: ZRC-20
deploys, mints, and transfers, all small JSON documents. In an unfiltered
feed they bury the images and the writing.

Explore therefore shows **artifacts** by default and lets you switch to
token operations or to everything. The split is taken from what the
protocol parsers actually found in each inscription, not from its media
type, because a token operation and a piece of writing are both plain text
on the wire. A second filter narrows by media: image, text, HTML, JSON,
video, audio, or 3D. When a filter returns nothing, the page says the
filter is why rather than implying the chain holds nothing.

## Honesty rules

- Status information (node height, indexer height, lag, mempool state) is
  always shown honestly; stale data is labeled STALE with the checkpoint
  time.
- Chain literals (txids, addresses, heights, hashes) render in full or
  with an explicit middle ellipsis plus a copy control, never truncated
  silently.
- An empty result always states which of the four situations produced it.
  [What an empty result means](/docs-zerdinals-and-zrunes/verify/coverage/).

## Related

- [Search](/docs-zerdinals-and-zrunes/verify/search/)
- [Public HTTP API](/docs-zerdinals-and-zrunes/developers/api/)
