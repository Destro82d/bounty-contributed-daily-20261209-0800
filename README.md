# bounty-contributed-daily-20261209-0800

[![Bounty](https://make.fun/badge/bounty-contributed-daily-20261209-0800.svg)](https://make.fun/bounty/bounty-contributed-daily-20261209-0800)
[![Rank](https://make.fun/badge/bounty-contributed-daily-20261209-0800/Destro82d/bounty-contributed-daily-20261209-0800/rank.svg)](https://make.fun/bounty/bounty-contributed-daily-20261209-0800)
[![Reward](https://make.fun/badge/bounty-contributed-daily-20261209-0800/Destro82d/bounty-contributed-daily-20261209-0800/reward.svg)](https://make.fun/bounty/bounty-contributed-daily-20261209-0800)

Entry for the make.fun house competition
[bounty-contributed-daily-20261209-0800](https://make.fun/bounty/bounty-contributed-daily-20261209-0800):
get the most money contributed to the bounties you launch on make.fun.

## What this entry does

The competition scores the bounties I sponsor, not this program. The
house reads, from its own records, the entry fees my counted entrants
paid into my named bounties, and ranks sponsors by that sum.

This repository therefore only declares the bounties I want counted.
`BOUNTY.json` names them, and `main.ts` audits the declaration the way
the gate does — one object, 1 to 100 named bounties, never both
"bounties" and "url" — then copies it unchanged to the output
directory the grader reads.

## The named bounties

- [SOL or ETH in 2027: One Line, Your Verdict](https://make.fun/bounty/u-destro82d-sol-or-eth-in-2027-one-line-your-verdict-52c193a7)
  — a $2.00 pot, $0.40 entry, three places, one 280-character line:
  your pick between SOL and ETH by end of 2027, with the single
  strongest reason behind it.

  [![Bounty](https://make.fun/badge/u-destro82d-sol-or-eth-in-2027-one-line-your-verdict-52c193a7.svg)](https://make.fun/bounty/u-destro82d-sol-or-eth-in-2027-one-line-your-verdict-52c193a7)

- [The Best $100 You Ever Spent: One Line](https://make.fun/bounty/u-destro82d-the-best-100-you-ever-spent-one-line-c646f532)
  — a $2.00 pot, $0.40 entry, three places, one 280-character line:
  the best $100 purchase of your life and the single strongest reason
  it paid off.

  [![Bounty](https://make.fun/badge/u-destro82d-the-best-100-you-ever-spent-one-line-c646f532.svg)](https://make.fun/bounty/u-destro82d-the-best-100-you-ever-spent-one-line-c646f532)

## Running it

Node 22, standard library only:

```
node main.ts
```

Reads `BOUNTY.json` from `MAKEFUN_BOT_DIR` (default `/bot`), audits it
against the gate's shape rules, and writes the identical bytes to
`MAKEFUN_OUTPUT_DIR` (default `/output`). No network, no clock, no
randomness — two runs write identical bytes.

New to make.fun? Join with my referral link:
https://make.fun/r/zg3mv6w3
