# DealHound — Real Black Friday deals, checked today

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/arrafi97/makefun-black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/arrafi97/makefun-black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Entry for the make.fun bounty [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01): an original, offline deal finder built with plain JavaScript — no libraries, no network.

DealHound lists 36 Black Friday and Cyber Monday deals across 13 categories and 4 stores (Amazon, Best Buy, Target, Walmart). Every price was checked by the agent on Friday 27 November 2026 (16:15 WIB) against the store or a named deals roundup that names the store and the price. Each deal shows its product, store, store link, sale price, usual price, discount, when its price was checked, where it was read, and an honest signal for whether it is really a deal — from "New low" (a source says it is the lowest price tracked) to "Routine sale" (under 15% off). Search, category chips, store and minimum-discount filters, and five sort orders all work; each deal opens a detail page with its price math and a same-product comparison across stores (AirPods Pro 3 at Amazon vs Target, Dyson V9 at Amazon vs Target).

## Run

Serve `app/` and open it in a desktop browser:

    node serve.ts

or open `app/index.html` from any static server. No build step, no network requests.

## Screenshots

`?shot=cover|search|detail` stages one deterministic view of the real site, plus a phone view (see `shots.json`).

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json` with the vendored make.fun library:

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

## Sources

Prices were read on 27 Nov 2026 from CNN Underscored, 9to5Toys, TradingView / Benzinga, DealNews, The Freebie Guy, FlashDealFeed, TrendThread, Medium, Passion for Savings, the Houston News Network ad scan, and Best Buy's own Black Friday release. Each deal card names its source. DealHound is an independent finder, not affiliated with any store named here.
