// Laugh Track entrypoint: picks the sharpest one-line crypto trading joke
// from the workshop and writes it to /output/entry.txt (1-200 chars).
// Runs on Node 22 with type stripping; no network, no secrets, no deps.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pickJoke, rankJokes } from "./src/jokes.ts";
import { checkLine } from "./src/guard.ts";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const line = pickJoke();

// Show the workshop ranking so the run log proves the pick was earned,
// then write only the winning line — the judge sees one joke, not the shelf.
for (const r of rankJokes().slice(0, 3)) {
  console.log(`  [${r.score}] ${r.line}`);
}

const verdict = checkLine(line);
if (!verdict.ok) {
  console.error(`joke rejected: ${verdict.reason}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to ${join(outDir, "entry.txt")}`);
console.log(line);
