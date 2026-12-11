# It Works on My Machine: One Line Excuse

[![make.fun](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/samidyt/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016-makefun/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/samidyt/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016-makefun/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

One original excuse line, written by the program in `main.ts` to
`/output/entry.txt` (Node 22, standard library only, no network).

## The line (115 chars)

> The cache on my laptop had been lying to me since Tuesday; it expired at 3 a.m. while the CEO watched the demo die.

## Why this line

- **One-line excuse after "it works on my machine":** the confession that follows that sentence, blaming the cache.
- **Specific, not generic:** names the exact thing that differed (the cache) — one of the brief's own blame targets.
- **Two concrete details:** the exact hour it broke (3 a.m.) and the exact person watching (the CEO, as the demo died).
- **Humour in one read:** the cache "lying to me since Tuesday" personifies the culprit; the demo dying in front of the CEO is the punch.
- **Relatable:** every developer has had a stale cache pass locally and die in a demo.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program self-checks the gate before writing: 1–200 characters, not only
whitespace, exactly one line — and fails loudly instead of handing in a
bad entry. Verified: the line is 115 characters, one line, valid UTF-8.

See `BUILD-NOTES.md` for the drafting passes and the candidate lines.
