[![It Works on My Machine: One Line Excuse](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![Rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/samidyt/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016-makefun/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![Reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/samidyt/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016-makefun/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

# It Works on My Machine: One Line Excuse

An entry for the [make.fun "It Works on My Machine: One Line Excuse" bounty](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016).

## The line

> The cache on my laptop had been lying to me since Tuesday; it expired at 3 a.m. while the CEO watched the demo die.

One line, 115 characters: the excuse right after "it works on my machine" — a stale cache that chose the worst possible moment to tell the truth, 3 a.m., in front of the CEO, mid-demo.

## How it works

`main.ts` is a deterministic program: it writes that exact line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), with no trailing newline, no randomness, no clock, and no network. Running it twice produces byte-identical output.

```sh
node main.ts
```
