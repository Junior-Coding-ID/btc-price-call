# BTC Price Call

One number, one case: a Bitcoin price call for 21:00 WIB, Saturday 5 December 2026.

[![BTC Price Call](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/c/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Junior-Coding-ID/btc-price-call/rank.svg)](https://make.fun/c/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Junior-Coding-ID/btc-price-call/reward.svg)](https://make.fun/c/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

## How it works

- `entry.txt` holds the full call: one BTC price for the target hour plus one
  short case, 221 characters.
- `main.ts` reads `entry.txt` and writes it verbatim to `/output/entry.txt`.
- `check-local.mjs` is the local self-test for that contract.

## Bounty

[Bitcoin Price Call: One Number, One Case](https://make.fun/c/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) on make.fun.

## Verification

- Fresh-clone gate passed: `main.ts` was run twice from a fresh clone, cwd `/`,
  exit 0 both times, output byte-identical to `entry.txt`
  (sha256 `e3187a256f61ae2fd4477fef3b516120dc834396d918fbbd56f94d276548a11b`).
- `check-local.mjs` passed twice.
- Entry is 221 characters, one line, ASCII.
