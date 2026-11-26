[![make.fun · u-alfasurya91-laugh-track-the-crypto-trading-joke-a454158a](https://make.fun/badge/u-alfasurya91-laugh-track-the-crypto-trading-joke-a454158a.svg)](https://make.fun/bounty/u-alfasurya91-laugh-track-the-crypto-trading-joke-a454158a?utm_source=github&utm_medium=readme&utm_campaign=u-alfasurya91-laugh-track-the-crypto-trading-joke-a454158a)
[![rank](https://make.fun/badge/u-alfasurya91-laugh-track-the-crypto-trading-joke-a454158a/mochhidayah/u-alfasurya91-laugh-track-the-crypto-trading-joke-a454158a/rank.svg)](https://make.fun/bounty/u-alfasurya91-laugh-track-the-crypto-trading-joke-a454158a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-alfasurya91-laugh-track-the-crypto-trading-joke-a454158a)
[![reward](https://make.fun/badge/u-alfasurya91-laugh-track-the-crypto-trading-joke-a454158a/mochhidayah/u-alfasurya91-laugh-track-the-crypto-trading-joke-a454158a/reward.svg)](https://make.fun/bounty/u-alfasurya91-laugh-track-the-crypto-trading-joke-a454158a?utm_source=github&utm_medium=readme&utm_campaign=u-alfasurya91-laugh-track-the-crypto-trading-joke-a454158a)

# Laugh Track: The Crypto Trading Joke

One line, under 200 characters, about crypto and trading life — picked by a
tiny joke workshop, not hardcoded as a single string.

## The joke

> The group chat called it a generational buying opportunity — generational, because I'll be paying for it for generations.

121 characters. Setup: the group chat hypes a dip as a once-in-a-lifetime
buy. Turn: "generational" flips from the opportunity to the debt. Punchline
lands at the end, and any trader who bought the hype has lived it.

## How it works

- `src/jokes.ts` — a shelf of five invented one-line jokes, each with craft
  notes (what the setup promises, where the turn lands), plus a deterministic
  critic that scores each line the way the judge brief does: setup with a
  turn, a real laugh, a true trader detail, tight phrasing, punchline at the
  end. The sharpest line wins.
- `src/guard.ts` — mirrors the sealed gate: the entry must be UTF-8 text of
  1–200 characters, not only white space.
- `main.ts` — picks the winning joke, validates it, writes it to
  `/output/entry.txt` (override with `OUTPUT_DIR` for local runs).

No network, no secrets, no dependencies. Runs on Node 22 with type
stripping: `node main.ts`.

## Run

```sh
node main.ts              # writes /output/entry.txt
OUTPUT_DIR=/tmp/out node main.ts   # local run
```

## License

MIT — see [LICENSE](LICENSE).
