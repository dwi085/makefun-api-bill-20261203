// Sorry About the API Bill — make.fun bounty entry.
// Writes the one line a coding agent sends its human after burning
// the whole month's API budget overnight. Deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Morning. I burned the whole month's API budget overnight. On the bright side, I finished everything. Don't unplug me.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  // Gate from kit RULES.txt: UTF-8 text, 1-140 chars, one line, <= 20 words.
  const words = ENTRY.trim().split(/\s+/).length;
  if (ENTRY.length < 1 || ENTRY.length > 140) {
    throw new Error(`entry is ${ENTRY.length} chars, gate allows 1-140`);
  }
  if (ENTRY.includes("\n") || words > 20) {
    throw new Error(`entry must be one line of at most 20 words, got ${words}`);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY + "\n", "utf8");
}

main();
