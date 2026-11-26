// Joke workshop: a shelf of invented one-line crypto trading jokes plus a
// small deterministic critic that scores each line the way the contest
// judge brief does — setup with a turn, a real laugh, a true trader detail,
// tight phrasing, punchline at the end — and picks the sharpest one.

export interface Candidate {
  line: string;
  // invented craft notes: what the setup promises and where the turn lands
  setup: string;
  turn: string;
}

const CANDIDATES: Candidate[] = [
  {
    line: "The group chat called it a generational buying opportunity — generational, because I'll be paying for it for generations.",
    setup: "group chat hype calls a dip a once-in-a-lifetime buy",
    turn: "generational flips from the opportunity to the debt",
  },
  {
    line: "I quit checking the chart every five minutes — now it's every four, and somehow I'm still the exit liquidity.",
    setup: "a trader swears off obsessive chart-watching",
    turn: "the 'fix' changes nothing and he is the exit liquidity",
  },
  {
    line: "My trading plan was buy low, sell high; my execution was buy the tweet, sell the panic, then blame the chart.",
    setup: "a clean plan every trader recites",
    turn: "the execution is the exact opposite, blamed on the chart",
  },
  {
    line: "I told my wife the dip was a discount — now the portfolio, the couch, and my dignity are all down 80%.",
    setup: "the dip is sold at home as a bargain",
    turn: "everything, dignity included, is down the same 80%",
  },
  {
    line: "I averaged down so many times my bag now owns the shovel, the dip, and the group chat's respect.",
    setup: "averaging down as a badge of honour",
    turn: "the bag ends up owning the tools and the respect",
  },
];

// Trader-life details the judge brief calls earned rather than generic.
const TRADER_DETAILS = [
  "chart",
  "bag",
  "group chat",
  "dip",
  "exit liquidity",
  "tweet",
  "panic",
  "portfolio",
];

function score(c: Candidate): number {
  let s = 0;
  const line = c.line;
  // Tight: the brief rewards economy, 90-170 chars is the sweet spot.
  if (line.length >= 90 && line.length <= 170) s += 3;
  else if (line.length <= 200) s += 1;
  // A real trader detail, earned not generic — capped so a line stuffed
  // with keywords cannot outscore a line with a genuine turn.
  let detailHits = 0;
  for (const d of TRADER_DETAILS) if (line.toLowerCase().includes(d)) detailHits += 1;
  s += Math.min(detailHits, 2) * 2;
  // Setup and turn both present in the craft notes: a clear two-beat line.
  if (c.setup.length > 10 && c.turn.length > 10) s += 2;
  // Punchline at the end: the turn's key word lands in the final clause.
  const tail = line.slice(Math.floor(line.length * 0.5)).toLowerCase();
  const turnWords = c.turn.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 4);
  if (turnWords.some((w) => tail.includes(w))) s += 3;
  // Wordplay echo: a long word repeated inside the line with a new meaning
  // (the setup word coming back as the punchline) is the strongest turn.
  const words = line.toLowerCase().split(/[^a-z']+/).filter((w) => w.length > 5);
  const echoed = new Set(words).size < words.length;
  if (echoed) s += 3;
  return s;
}

export function rankJokes(): { line: string; score: number }[] {
  return CANDIDATES.map((c) => ({ line: c.line, score: score(c) })).sort(
    (a, b) => b.score - a.score || a.line.length - b.line.length,
  );
}

export function pickJoke(): string {
  return rankJokes()[0].line;
}
