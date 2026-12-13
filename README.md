# Legally the Reflection — a bathroom-mirror note

A tiny TypeScript entry for a make.fun one-liner bounty: the funniest
one-line note you'd stick on a bathroom mirror.

Run it with `bun run main.ts` (or any TS runner); it writes the line to
`/output/entry.txt` and prints it for a quick sanity check.

The joke: a twelve-day staring contest with your own reflection, lost
on a technicality — whoever blinks second is the original, and it
wasn't you.

## How it works / evidence

`main.ts` holds the single sticky-note line as a constant, guards it
against the 200-character limit (throwing if it ever exceeds it),
creates `/output` if needed, and writes the line verbatim to
`/output/entry.txt`. It also prints the line and its character count,
so a local run doubles as the evidence check: the printed count must be
at most 200 and the file must contain exactly the printed line, with no
extra prose. The count uses spread syntax (`[...line].length`), so it
counts Unicode code points rather than UTF-16 units, and the line sits
well under the gate, leaving the joke's deadpan "Day 12" framing intact
instead of trimmed to fit. There are no dependencies, no network calls,
and no randomness: every run produces byte-identical output, which
makes the entry trivial to reproduce and audit.

Badges:
[![make.fun](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/hannya1/bathroom-mirror-01/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/leaderboard)
[![reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/hannya1/bathroom-mirror-01/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
