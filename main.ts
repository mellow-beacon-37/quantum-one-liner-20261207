// Quantum One-Liner Sprint — a quantum computer's one-liner.
// Writes exactly one line (<= 280 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output) and prints the same line to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My quantum computer got written up at its performance review: it runs 2^256 calculations at once and they still called it indecisive.";

// The competition caps the line at 280 characters — fail loudly, never silently truncate.
if ([...line].length > 280) {
  throw new Error(`line is ${[...line].length} chars, over the 280-char limit`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
