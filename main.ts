// It Works on My Machine: One Line Excuse — make.fun entry.
// Deterministic: writes one fixed line to <output>/entry.txt.
// No randomness, no clock, no network, no environment-dependent output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FIRST_CLAUSE =
  "The cache on my laptop had been lying to me since Tuesday;";
const SECOND_CLAUSE =
  " it expired at 3 a.m. while the CEO watched the demo die.";
const ENTRY = FIRST_CLAUSE + SECOND_CLAUSE;

// Gate: the sealed scorer only accepts 1–200 UTF-8 characters, one line,
// no trailing newline. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1–200 characters`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
