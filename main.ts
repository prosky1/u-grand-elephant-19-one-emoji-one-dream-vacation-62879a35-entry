// One Emoji, One Dream Vacation — entry program.
// Writes exactly one emoji, the dream vacation, to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const DREAM_VACATION = "🏝️";

// The house gate requires /output/entry.txt to be UTF-8 text of 1 to 8
// characters, not only white space — so validate before writing.
const chars = [...DREAM_VACATION];
if (chars.length < 1 || chars.length > 8 || DREAM_VACATION.trim() === "") {
  throw new Error("entry must be 1 to 8 non-whitespace characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", DREAM_VACATION, "utf8");

// Confirm what was written is exactly the single emoji, byte for byte.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== DREAM_VACATION) {
  throw new Error("written entry does not match the single emoji");
}
