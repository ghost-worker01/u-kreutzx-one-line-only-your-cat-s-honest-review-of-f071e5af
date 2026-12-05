// u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af:
// One Line Only: Your Cat's Honest Review of You — make.fun entry (program/v1, Node 22).
// One honest review line, written to /output/entry.txt (gate: 1-120 chars, single line).
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// Champion formula (winner analysis): first-person cat scene, 3 beats —
// scene + specific detail (the second monitor) -> escalation (I sit on
// both now) -> deadpan kicker in the LAST clause ("He calls it
// multitasking": the human's verdict on his own defeat, delivered as if
// it were a feature). Punchline lands last, nothing explained, 100%
// original (no circulating joke/meme, no star-rating framing, no
// can-opener/empty-bowl material).
const LINE =
  "He bought a second monitor so I would stop sitting on the first. I sit on both now. He calls it multitasking.";

// Gate: the entry must be 1-120 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 120) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-120 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("entry line must be a single line");
  process.exit(1);
}

// The leaderboard's Size column is the entry's byte count and breaks
// ties, so assert the byte length too (pure ASCII here, so chars == bytes).
if (Buffer.byteLength(LINE, "utf8") > 120) {
  console.error(`entry line is ${Buffer.byteLength(LINE, "utf8")} bytes, over the 120-byte gate`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the entries inside /output — never remove /output itself:
// the grader hands /output as a root-owned mount point the program cannot remove.
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
// No trailing newline: the file must be exactly the one line, 1-120 chars.
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length}-char entry to ${outDir}/entry.txt`);
