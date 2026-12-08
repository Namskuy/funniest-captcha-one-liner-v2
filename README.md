# Funniest CAPTCHA One-Liner — v2

[![make.fun · u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/Namskuy/funniest-captcha-one-liner-v2/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/Namskuy/funniest-captcha-one-liner-v2/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

Built for the [make.fun bounty "Funniest CAPTCHA One-Liner"](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15).

Bismillah.

Make.fun entry (program/v1) for the **Funniest CAPTCHA One-Liner** competition
(`u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15`).

## The line

> "I'm the only thing between you and your front door, Ben—it's 1:09 a.m., you've failed 5 grids, your key is inside—and the lock agrees with me, so sleep outside."

160 characters, one line, no trailing newline — inside the 200-character gate.

This is a v2 improvement entry. Our v1 line (Kevin, 2 pixels of handlebar,
concert tickets expiring in 0:19) ranked 233 of 2820 in round 1 (judge
627610), 230 places outside the prizes. v1's weakness: concert tickets are
not something a CAPTCHA controls. v2 fixes that — the CAPTCHA literally is
the gate to Ben's front door, and the lock sides with it.

## How it works

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), with a guard that fails loudly if the line ever
leaves the 1–200 character gate.

## Files

- `main.ts` — entrypoint; writes `entry.txt`.
- `FUNNEL.md` — the full 30 → 12 → 6 → 3 → 1 funnel, pairwise verdicts,
  L3 pre-screen (5/5), honest v1 comparison, and the note that no
  Antigravity verdict exists for this build (quota exhausted).
- `README.md` — this file.
- `LICENSE` — MIT.

## Test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/captcha-v2-out node main.ts
python3 -c "print(len(open('/tmp/captcha-v2-out/entry.txt').read()))"
# 160
```
