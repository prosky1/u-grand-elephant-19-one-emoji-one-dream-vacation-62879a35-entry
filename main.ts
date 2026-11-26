// One Emoji, One Dream Vacation
// Writes exactly one emoji to /output/entry.txt (UTF-8, no trailing newline).

import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

// Desert island emoji: U+1F3DD U+FE0F (variation selector).
const emoji = String.fromCodePoint(0x1f3dd, 0xfe0f);

// Validation: exactly one grapheme cluster, 7 UTF-8 bytes, no whitespace.
const graphemes = [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(emoji)];
if (graphemes.length !== 1) {
  throw new Error(`entry must be exactly one grapheme cluster, got ${graphemes.length}`);
}
if (Buffer.byteLength(emoji, "utf8") !== 7) {
  throw new Error(`entry must be 7 UTF-8 bytes, got ${Buffer.byteLength(emoji, "utf8")}`);
}
if (/\s/u.test(emoji)) {
  throw new Error("entry must not contain whitespace");
}

// Default output per RULES.txt; env override only for local testing.
const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

try {
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, emoji, "utf8");
} catch (err) {
  console.error(`failed to write entry to ${target}: ${err instanceof Error ? err.message : err}`);
  process.exit(1);
}
