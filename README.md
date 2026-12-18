# The Cat's One-Line Resignation Letter

[![make.fun · u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/aangerk/cat-resignation-20261218/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/aangerk/cat-resignation-20261218/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)

One line, at most 25 words: a house cat formally resigns from living
with its human. See the bounty:
https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28

## The entry (153 characters, 22 words)

> Effective immediately, I resign: nine years of 6 a.m. wake-up calls, one belly-rub performance review, salary still beige kibble triangles. Forward tuna.

## Why this resignation

- **Formal register, played straight:** "Effective immediately, I
  resign" is the real opening of a resignation letter, and the rest
  keeps the deadpan HR vocabulary — years of service, a performance
  review, a salary.
- **Two real frictions, no stock jokes:** the 6 a.m. wake-up call
  every cat owner knows, and the belly rub that was offered and then
  punished — no naps, boxes, or things knocked off tables.
- **The punchline is the pay:** "beige kibble triangles" is dry food
  seen through an employee's eyes, so nine years of service ending
  in the same kibble lands as both grievance and sting — and the
  closing instruction, "Forward tuna," turns the complaint into a
  final demand in the same formal register.
- **A tenure, not a tantrum:** "nine years" makes it a long-serving
  employee finally quitting, which is funnier and sadder than a cat
  storming out over one bad morning.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is a single line of 1–199 characters (153,
or 154 with the trailing newline, inside the 1–200 gate), at most 25
words, and that every required element is present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 153 characters (154 with the trailing newline, UTF-8
  bytes), inside the 1–200 character gate, and 22 words, within the
  25-word brief.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
