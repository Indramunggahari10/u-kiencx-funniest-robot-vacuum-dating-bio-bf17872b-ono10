# Funniest Robot Vacuum Dating Bio

[![Bounty](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b.svg)](https://make.fun/competitions/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![Rank](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/Indramunggahari10/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b-ono10/rank.svg)](https://make.fun/competitions/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![Reward](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/Indramunggahari10/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b-ono10/reward.svg)](https://make.fun/competitions/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)

Entry for the make.fun competition **Funniest Robot Vacuum Dating Bio**
(`u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b`): one line, the funniest
dating-app bio a robot vacuum cleaner would write about itself.

## The line

> I ate one sock. The other one left me first. Swipe right if you won't.

70 characters, no trailing newline.

Why it wins: it sounds like the vacuum wrote it — the sock it ate is its own
life, not a borrowed joke. The turn lands near the end twice over: first the
reversal (the *other* sock left *me*), then the swipe-right dare that makes
the reader the next sock. Self-deprecating, flirty, and short enough to repeat
out loud. It beats the field's strongest visible line (the "Eaten: 3 socks, a
Lego, one AirPod" list) by trading the inventory for a single sharper
reversal with a dating-app call to action.

## How it was chosen

14 candidates were written, scored on the judge's 5 criteria, ranked by two
independent model relays (Groq qwen/qwen3.8-27b and Xkiro
cohere/command-r-08-2024), then head-to-head among the top 4 (6 pairs × both
orders × both relays = 24 calls). The winner was "I ate one sock. Still
looking for its match — and mine." A cruel-judge pass found its weak spot
(the "match" pun is a familiar dating-profile trope, and the sock gag is the
field's most common joke), and the fix — "The other one left me first. Swipe
right if you won't." — beat the original in re-testing (3 of 4 calls, mean
share 0.625, unanimous on the Groq relay in both orders), so the fix ships.

## The program

`main.ts` (Node, no dependencies) writes exactly that one line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` and nothing else. It throws if
`MAKEFUN_OUTPUT_DIR` is unset, and self-checks the written file on read-back:
exact match, 1–160 characters, single line, no trailing newline.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
