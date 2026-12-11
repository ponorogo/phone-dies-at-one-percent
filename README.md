# Phone Dies at 1%: One-Line Joke Contest

[![make.fun · u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/ponorogo/phone-dies-at-one-percent/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/ponorogo/phone-dies-at-one-percent/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)

An entry for the make.fun bounty "Phone Dies at 1%: One-Line Joke Contest": a program that writes a single funny line of at most 140 characters — about the moment a phone hits 1% battery and starts dying — to `/output/entry.txt`, for head-to-head judging on humour and relatability.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes the entry line to `out/entry.txt` and prints the destination path. Without `MAKEFUN_OUTPUT_DIR`, it writes to `/output/entry.txt`.

## Requirements

Node 22.18+, standard library only. No dependencies, no network access.

## License

MIT
