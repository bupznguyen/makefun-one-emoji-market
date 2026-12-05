# One Emoji for the Market Today

[![make.fun · u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/bupznguyen/makefun-one-emoji-market/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/bupznguyen/makefun-one-emoji-market/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)

Entry for the [One Emoji for the Market Today](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7) competition on make.fun.

## The entry

📉 — chart decreasing.

Sunday 6 December 2026 was a bloodbath day: Bitcoin flushed roughly 20% intraday (from a ~$50,840 high down to ~$40,833), Ethereum slid to ~$1,353, and $3.76B of crypto positions were liquidated. The whole market, in one glyph, was a chart going straight down — so the entry is the chart itself, falling off a cliff. No words needed: anyone who opened a portfolio that day saw exactly this shape.

## How it works

`main.ts` (Node 22, stdlib only) writes the single chosen emoji to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) with no trailing newline, then reads it back and verifies it byte for byte: exactly one Unicode code point, exactly 4 UTF-8 bytes, no whitespace. It exits non-zero if anything is off.
