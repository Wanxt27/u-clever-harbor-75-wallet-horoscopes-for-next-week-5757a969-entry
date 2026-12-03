// Wallet Horoscopes for Next Week — one-line horoscope for a crypto wallet.
// Writes a single deterministic line (at most 20 words) to $OUTPUT_DIR/entry.txt.
// Node 22 stdlib only. Never deletes the output directory itself.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Mercury retrogrades into your seed phrase: you'll buy the top, sell the bottom, and call it strategy all week.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Clear only the known previous output file, never the directory itself.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  if (name === "entry.txt") {
    rmSync(join(outDir, name));
  }
}

writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

// Verify what was written: one line, within the word and byte limits,
// with no trailing whitespace and an exact byte count on re-read.
const back = readFileSync(join(outDir, "entry.txt"), "utf8");
const trimmed = back.trim();
if (trimmed !== LINE) {
  throw new Error("entry.txt content does not match the horoscope line");
}
if (back !== LINE + "\n") {
  throw new Error("entry.txt must be the line plus exactly one newline");
}
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(LINE, "utf8") + 1) {
  throw new Error("entry.txt byte length mismatch on re-read");
}
if (back.split("\n").filter((l) => l.length > 0).length !== 1) {
  throw new Error("entry.txt must hold exactly one line");
}
const words = LINE.split(/\s+/).length;
if (words > 20) {
  throw new Error(`horoscope has ${words} words, over the 20-word limit`);
}
if (LINE.length > 140) {
  throw new Error(`horoscope has ${LINE.length} characters, over the 140-character limit`);
}
console.log(`wrote entry.txt: ${LINE.length} chars, ${words} words`);
