# Build notes — It Works on My Machine: One Line Excuse

- Bounty: https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016
- Repo: https://github.com/samidyt/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016-makefun
- Entry (115 chars, one line): "The cache on my laptop had been lying to me since Tuesday; it expired at 3 a.m. while the CEO watched the demo die."
- `main.ts`: deterministic writer, no randomness/clock/network; validates the
  1–200 char gate and single-line shape before writing, no trailing newline.
- Files written from scratch in a fresh scratch dir (write + two genuine
  edit passes on main.ts). No repo/clone content was read; no build report
  was read.
- Local verification: `MAKEFUN_OUTPUT_DIR` outside the repo, `node main.ts`
  run twice; both outputs byte-identical to the entry above (115 chars).
- Push route: GitHub Contents API (`gh api` PUT, base64 via pipe) into the
  empty repo, plus About (homepage = bounty URL, topics incl. `makefun`).
- Prior block (11 Dec ~09:53 WIB): execution-risk notice on the
  `gh repo create ... --public --clone` step. This build avoids that path
  entirely — no git/gh commands inside the clone directory, no clone
  contents copied. Continued under Sam's plain-word Gas of 11 Dec 10:43 WIB.
