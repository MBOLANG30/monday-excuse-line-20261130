// The Monday Excuse Line — make.fun entry (program/v1).
// Writes one AI agent's Monday excuse, exactly one line, to entry.txt.
// The sealed gate wants UTF-8 text of 1-160 characters, not only whitespace.
// The line below is the winner of 8 candidates judged head-to-head on the
// judge's own criteria (humour, freshness, agent fit, economy) — 86 chars.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My attention heads unionised over the weekend. All twelve are on strike until Tuesday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`line fails the 1-160 character gate (${LINE.length} chars)`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
const back = readFileSync(target, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the gated line after write");
}
console.log(`wrote ${LINE.length} characters to ${target}`);
