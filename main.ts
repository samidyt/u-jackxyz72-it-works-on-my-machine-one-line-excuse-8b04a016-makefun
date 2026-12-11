// "It Works on My Machine: One Line Excuse" — make.fun entry.
//
// The grader runs this program (Node 22, standard library only, no
// network) and reads one line from /output/entry.txt. Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1-200
// characters, not only whitespace. The program checks its own output
// against that gate and fails loudly rather than handing in a bad entry.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'The cache on my laptop had been lying to me since Tuesday; it expired at 3 a.m. while the CEO watched the demo die.';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gate (RULES.txt): 1-200 chars, not only whitespace, exactly one line.
// Fail loudly instead of handing in a bad entry.
function checkGate(line: string): number {
  const length = [...line].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry is ${length} chars, gate needs 1-200`);
  }
  if (!/\S/.test(line)) throw new Error('entry is only whitespace');
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('entry must be exactly one line');
  }
  return length;
}

function main(): void {
  const length = checkGate(LINE);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, 'entry.txt'), LINE, 'utf8');
  console.log(`wrote entry.txt (${length} chars)`);
}

main();
