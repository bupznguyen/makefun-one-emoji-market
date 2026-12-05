import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

// One emoji for the market today — 6 Dec 2026: the market fell off a cliff.
// BTC flushed ~20% intraday ($50,840 high to $40,833 low), $3.76B liquidated.
// The sharpest single glyph for that day: a chart crashing down.
const EMOJI = "\u{1F4C9}";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // The entry must be exactly one emoji: a single Unicode code point,
  // no whitespace, no trailing newline, nothing else.
  const points = [...EMOJI];
  if (points.length !== 1 || /\s/.test(EMOJI)) {
    console.error("invalid entry: must be exactly one emoji code point");
    process.exit(1);
  }
  // A lone surrogate or a multi-code-point sequence is not one emoji.
  if (EMOJI.codePointAt(0) === undefined || EMOJI.length !== 2) {
    console.error("invalid entry: not a single astral-plane code point");
    process.exit(1);
  }

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, EMOJI, "utf8");
  chmodSync(outPath, 0o644);

  // Read back and verify what is on disk, byte for byte.
  const written = readFileSync(outPath, "utf8");
  if (written !== EMOJI) {
    console.error("verify failed: entry.txt does not match the chosen emoji");
    process.exit(1);
  }
  // Byte-level check: exactly the 4 UTF-8 bytes of U+1F4C9, no newline.
  const bytes = readFileSync(outPath);
  const expected = Buffer.from(EMOJI, "utf8");
  if (!bytes.equals(expected) || bytes.length !== 4) {
    console.error("verify failed: entry.txt is not exactly 4 bytes");
    process.exit(1);
  }
}

main();
