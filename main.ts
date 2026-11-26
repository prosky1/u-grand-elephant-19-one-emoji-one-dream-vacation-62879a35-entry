// One Emoji, One Dream Vacation
// Writes exactly one emoji to /output/entry.txt (UTF-8, no trailing newline).

import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

// Desert island emoji: U+1F3DD U+FE0F (variation selector).
const emoji = String.fromCodePoint(0x1f3dd, 0xfe0f);

// Default output per RULES.txt; env override only for local testing.
const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

await mkdir(dirname(target), { recursive: true });
await writeFile(target, emoji, "utf8");
