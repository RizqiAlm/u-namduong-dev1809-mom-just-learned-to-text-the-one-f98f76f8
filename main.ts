// Please Disregard — a one-line entry for make.fun's "Mom Just
// Learned to Text" bounty: the funniest single line, at most 120
// characters, written to /output/entry.txt.
//
// The obvious angles are ALL CAPS and autocorrect disasters. This
// line goes somewhere quieter and more recognisable: a mother who
// has just learned to text, sending the wrong message to the whole
// family group — and then, instead of panicking, issuing a formal
// retraction, as if a group chat were a newspaper and she its
// editor. The specific detail (Dad's snoring, meant for Aunt Linda)
// makes it feel like a real text; the signed sign-off, "— Mama",
// is the punchline, because nobody who signs a text thinks of it
// as a text at all. She thinks of it as a letter.
//
// Run with `node main.ts`. Output goes to /output, or to
// $MAKEFUN_OUTPUT_DIR when set (local verification).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TITLE = 'Please Disregard';
const ENTRY_SLUG = 'u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8';
const MAX_CHARS = 120;

const LINE =
  "That last message about your father's snoring was meant for " +
  'Aunt Linda. Please disregard. — Mama';

function checkGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): ${chars} characters, ` +
        `gate allows 1 to ${MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${ENTRY_TITLE} (${ENTRY_SLUG}): line is only white space`);
  }
  if (line.includes('\n')) {
    throw new Error(`${ENTRY_TITLE} (${ENTRY_SLUG}): must be a single line`);
  }
  // No stray edge white space: every counted character should be
  // part of the joke, and the formal sign-off must survive intact —
  // it is the punchline, so guard it explicitly.
  if (line !== line.trim()) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): leading or trailing white space`,
    );
  }
  if (!line.endsWith('— Mama')) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): the signed sign-off is missing`,
    );
  }
}

function main(): void {
  checkGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
}

main();
