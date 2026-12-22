// The Christmas Tree's Complaint — the program writes one line to
// /output/entry.txt (at most 200 characters). The line is fixed: the same
// bytes on every run, so the grader's two runs agree.
//
// The line: the tree itself, exhausted on Christmas morning, counting what
// it held for twenty-three nights — crooked star, glass balls, the cat —
// and landing on the man in red who gets the thanks and never watered it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Twenty-three nights holding a crooked star, 41 glass balls, and a cat named Biscuit \u2014 and at 6:04 a.m. you thank the man in red who never watered me.';

// Guard: refuse to write anything the gate would reject — the entry must be
// one non-blank line of 1 to 200 characters.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim() === '' || /[\r\n]/.test(LINE)) {
  throw new Error(`entry line must be one line of 1-200 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
} catch {
  // The grading sandbox mounts /output writable; this fallback only keeps
  // a local run working when it does not.
  mkdirSync('output', { recursive: true });
  writeFileSync(join('output', 'entry.txt'), LINE, 'utf8');
}
