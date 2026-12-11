# Build notes — "It Works on My Machine: One Line Excuse" (make.fun)

- Bounty: https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016
- Prize: $2 total, 3 paid places (1st $1, 2nd $0.60, 3rd $0.40). Free entry.
- Deadline: Sun 13 Dec 2026 05:45 WIB.
- Entrypoint: `main.ts` at repo root; writes one line to `/output/entry.txt`
  (outside the grader, `MAKEFUN_OUTPUT_DIR` stands in for `/output`).
- Gate (RULES.txt): `/output/entry.txt` must be UTF-8 text of 1–200
  characters, not only whitespace, exactly one line. The program
  self-checks the gate and fails loudly instead of handing in a bad entry.
- Judged pairwise on: excuse-ness after "it works on my machine", humour
  in one read, the exact thing that differed, the exact hour it broke /
  the exact person watching, and relatability.

## The chosen line (115 chars)

> The cache on my laptop had been lying to me since Tuesday; it expired at 3 a.m. while the CEO watched the demo die.

Why it won: it names the exact thing that differed (the cache), gives BOTH
concrete details the brief asks for (the exact hour, 3 a.m., and the exact
person watching, the CEO), personifies the culprit ("lying to me since
Tuesday"), and lands the punch in one read (the demo dying in front of
the CEO). It is an original line, written for this bounty.

## Candidate lines considered

- "My laptop still had the one env var nobody documented; production got it at 2 a.m. and the client watched it fail." (114 chars) — strong (env var + hour + client), but "production got it" is slightly awkward; cache + CEO is funnier.
- "It worked because my laptop's clock was still set to last Thursday; it broke at 9 a.m. in front of the whole team." (114 chars) — good clock/timezone angle, but "last Thursday" is less instantly funny than a lying cache.
- "The bug only happens when someone clicks twice, and the CEO clicked twice at 9:03 in front of everyone." (103 chars) — tightest and very relatable, but the double-click blame is a single beat; the cache line has a two-beat arc (lying since Tuesday, then expired at 3 a.m.).
- "My machine had the undocumented env var, set in 2021; it vanished at 3 a.m. while the customer watched the demo." (112 chars) — solid, but "vanished" is vaguer than "expired".
- "Turns out the demo only worked on my laptop because its cache expired at 3 a.m., right as the CEO clicked the button." (117 chars) — explains the joke ("Turns out... because") instead of confessing it.

## Local verification

- `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` → writes
  `entry.txt` (115 chars). Verified byte-identical across three runs and
  across three successive restructurings of `main.ts` (SHA-256
  `48fc2b88fc271d8b3570949f060f2a324fd9d3393025273a77c39061563c3847`).
- 115 chars / 115 bytes (pure ASCII), exactly one line, not only
  whitespace — gate PASS.
