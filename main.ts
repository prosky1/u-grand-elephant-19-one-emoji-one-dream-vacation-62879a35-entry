// One Emoji, One Dream Vacation — entry v4
// Emits exactly one emoji glyph to /output/entry.txt as UTF-8 with no
// trailing newline, per RULES.txt (gate: UTF-8 text, 1-8 characters).
//
// Pick: U+1F6D6 HUT — a lone thatched hut reads at a glance as the
// specific dream of staying somewhere remote and quiet (overwater
// bungalow / island hut), fresher than the overused island/beach crowd.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const HUT = "\u{1F6D6}";

function assertSingleGlyph(text: string): void {
  const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
  const clusters = Array.from(segmenter.segment(text));
  if (clusters.length !== 1) {
    throw new Error(`expected exactly 1 grapheme cluster, found ${clusters.length}`);
  }
  if (/\s/u.test(text)) {
    throw new Error("entry must not contain whitespace");
  }
  if (text.length === 0) {
    throw new Error("entry must not be empty");
  }
  // U+1F6D6 is one astral code point: 2 UTF-16 units, 4 UTF-8 bytes.
  if (text.codePointAt(0) !== 0x1f6d6 || [...text].length !== 1) {
    throw new Error("entry must be exactly the single code point U+1F6D6");
  }
  if (Buffer.byteLength(text, "utf8") !== 4) {
    throw new Error(`entry must encode to 4 UTF-8 bytes, got ${Buffer.byteLength(text, "utf8")}`);
  }
}

assertSingleGlyph(HUT);

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, HUT, { encoding: "utf8" });
