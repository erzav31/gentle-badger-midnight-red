// Midnight Red Build: Funniest Agent Excuse
// Entry program for u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b.
// Writes one line — the excuse an AI coding agent gives at midnight while the
// build is still red — to /output/entry.txt. The line is 134 ASCII chars,
// inside the gate of 1 to 180 characters.
//
// The joke, in one sentence: I spent 47 minutes blaming a flaky test for 214
// failures, then realised the test was right and my last commit was the bug.
// The thing I blamed is the thing that was saving the build all along.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "At midnight I spent 47 minutes blaming a flaky test for 214 failures, then realised the test was right and my last commit was the bug.";

// Gate from RULES.txt: /output/entry.txt must be UTF-8 text of 1 to 180
// characters, not only white space. Fail loudly here instead of shipping
// an entry the sealed scorer would refuse.
if (LINE.length < 1 || LINE.length > 180 || !LINE.trim()) {
  throw new Error(`entry line fails the 1-180 char gate: ${LINE.length} chars`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
