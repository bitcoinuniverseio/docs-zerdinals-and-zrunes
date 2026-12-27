# Screenshot manifest

Every capture in this directory records how it was produced, so a stale one
can be detected and regenerated identically.

| File | Product commit | URL | Viewport | Theme | Captured | Command |
| --- | --- | --- | --- | --- | --- | --- |
| discover-1440-dark.png | f4146730103775b5043a8aa011fa338cce05c56a | https://zordinals.run/ | 1440x900 | dark | 2026-11-20 | Playwright chromium: goto, visible heading, release marker, viewport screenshot |
| inscribe-choose.webp | not stated by the live site, main file `assets/index-CH3GV3mW.js` | https://zordinals.run/create/inscribe | 390x780 at 2x | dark | 2026-12-27 | Playwright chromium, reads only: step 1, viewport screenshot, WebP |
| inscribe-review.webp | not stated by the live site, main file `assets/index-CH3GV3mW.js` | https://zordinals.run/create/inscribe | 390x780 at 2x | dark | 2026-12-27 | Playwright chromium, reads only: step 2 with a sample text, nothing sent, viewport screenshot, WebP |
| zkmap-pick.webp | not stated by the live site, main file `assets/index-CH3GV3mW.js` | https://zordinals.run/explore/zkmap | 390x780 at 2x | dark | 2026-12-27 | Playwright chromium, reads only: block 125 selected, nothing sent, viewport screenshot, WebP |

Regeneration: run a Playwright chromium page at the listed viewport with
`colorScheme` set to the listed theme against the listed URL, wait for
network idle plus 3 seconds, and take a viewport screenshot. Update the
product commit column from `src/data/status.json`, which
`npm run status:refresh` fills from the live product, and refresh this row.

A screenshot is stale whenever the product commit here differs from
`product.deployedCommit` in `src/data/status.json`. Recapture rather than
leaving the two disagreeing: the header navigation is visible in this
capture, so a navigation change makes the image wrong, not merely dated.
