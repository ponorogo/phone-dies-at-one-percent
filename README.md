# Phone Dies at One Percent

[![make.fun · u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/ponorogo/phone-dies-at-one-percent/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/leaderboard)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/ponorogo/phone-dies-at-one-percent/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)

Everyone has stood over a dying phone doing triage.

Brightness goes down to a candle flicker. Background apps get closed
with the urgency of a surgeon clearing an operating table. Then comes
the ritual nobody admits to: pressing the power button again and again,
just to confirm the little percentage has not given up yet.

This repository turns that familiar panic into a single line of comedy.
The whole entry fits comfortably inside the competition limit of
140 characters, with room to spare.

## The line

> At 1%, I dim the screen, murder every app, whisper 'stay with me,' waking it every 10 seconds to check it's alive.

That is 114 characters, punctuation and spaces included.

## How it runs

The program is a single TypeScript file, `main.ts`, written for Node 22.
It needs no dependencies and no build step.

Run it like this:

```sh
node main.ts
```

When the `MAKEFUN_OUTPUT_DIR` environment variable is set, the entry is
written to `entry.txt` inside that folder. When the variable is absent,
the program falls back to writing `/output/entry.txt`.

Before anything touches the disk, the line is checked: it must be
non-empty, stay within 140 characters, remain on one line, carry no
stray surrounding spaces, and end with sentence punctuation. If any of
those checks fail, the program stops with a clear error instead of
producing a malformed entry.

## Why so small

The joke is the deliverable, so the code stays out of its way.
One constant holds the line, one function guards the rules, and one
small main routine writes the file. Anything larger would be charging
the battery of a phone that is already at one percent.

## License

Released under the MIT License. See the `LICENSE` file for details.
