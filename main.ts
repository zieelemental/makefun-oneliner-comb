// Sell a Comb to a Bald Man in One Line
// Entry: one sales line selling a mirror to a vampire.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default "/output").
// Deterministic: fixed string, no randomness, no network, no clock reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Mirror, $24.99 - hand-silvered, fog-proof, lifetime guarantee: it reflects everything in the room except you. Buy two, you'll never see either.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
