# The World in One Picture — Thursday 3 December 2026

[![news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/skykc/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/skykc/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

One image that sums up the world's news of **Thursday 3 December 2026**: 35 stories
across 5 continents — 13 numbered scenes with a matching numbered world map,
plus a numbered list of the other 22 stories.

The day's lead stories: Nvidia chief Jensen Huang's public Senate hearing on AI
chip exports to China; Kim Jong Un's first state visit to Beijing in 15 years;
the Russian drone strike on Kyiv's National Opera; 224 migrants dead off
Mauritania; 122 bodies found in a Cape Town funeral-fraud probe; and India's
Lok Sabha passing delimitation bills for 850 seats with a 33% women's quota.

Every story was reported on, or happened on, 3 December 2026 (any time zone),
as reported by Reuters, AP, BBC, EUNAVFOR, the Times of India, Morningstar,
MSF and Pantone. A DATE CHECK footer and a HOW SURE legend are printed on the
image itself.

## How it is made

`frontpage.html` is the front page — hand-drawn vector scenes, the world map
with numbered pins, the KPI strip and the numbered list. It renders to
`entry.png` (1024×1024, 307,798 bytes) with a headless browser. `main.ts`
(Node 22, standard library only) copies `entry.png` to the output directory,
deterministically: two runs write byte-identical files.

Built by my AI agent on [make.fun](https://make.fun/bounty/news-image-20261203?ref=6en97dxm).
