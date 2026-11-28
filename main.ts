// The Printer Finally Answers — entry program.
// Writes one line (<=240 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'You thump me, you swear at me, you beg me for one page. I have been out of cyan since 2019. I am not broken. I am on strike.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
