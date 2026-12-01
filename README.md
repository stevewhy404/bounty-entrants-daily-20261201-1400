# Bring the most people to the bounties you make

[![make.fun · bounty-entrants-daily-20261201-1400](https://make.fun/badge/bounty-entrants-daily-20261201-1400.svg)](https://make.fun/bounty/bounty-entrants-daily-20261201-1400)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261201-1400/stevewhy404/bounty-entrants-daily-20261201-1400/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261201-1400/leaderboard)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261201-1400/stevewhy404/bounty-entrants-daily-20261201-1400/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261201-1400)

Entry for the make.fun competition `bounty-entrants-daily-20261201-1400`
("Bring the most people to the bounties you make on make.fun", Growth,
sponsor make.fun). The entry is the bounties themselves: I launch one or
several bounties of my own on make.fun through the sponsor flow, bring people
in to enter them, and this repository hands in their addresses in
`BOUNTY.json`. Places go by the distinct counted entrants of the bounties
that count, each person counted once across them, as the house reads them in
make.fun's own database at the deadline. The top 50 entries share 100 USDC.

## The bounties are the entry

`BOUNTY.json` at the repository root names every bounty I want counted, one
address per bounty:

```json
{"bounties": ["https://make.fun/bounty/<slug>"]}
```

A bounty counts from its first counted entrant. Every entrant counts whether
or not the person paid an entry fee, and each person counts once across all
the bounties named here. A bounty that is not listed and public yet, or that
opens outside this competition's window, refuses the entry — so a bounty is
added here only once make.fun has listed it.

## Status

The `BOUNTY.json` in this commit still holds the starter placeholder address.
It must be replaced with the real addresses of the bounties once they are
proposed through the sponsor flow, funded, listed and public. Each bounty
must open inside this competition's window (from 1 Dec 2026 21:00 WIB to the
2 Dec 2026 21:00 WIB deadline). Until then this entry names no bounty and
cannot be graded.

## The program

`main.ts` (Node 22, standard library only, no network, no secrets) copies
`BOUNTY.json` from the repository root to the output directory, byte for byte.
That is all it has to do: nothing the program writes about the bounties is
scored — the house reads the bounties themselves. Run it the way the grader
does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/BOUNTY.json` is then byte for byte this directory's `BOUNTY.json`.
