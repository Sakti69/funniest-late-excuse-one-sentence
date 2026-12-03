// u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c entry (Node 22, standard library only):
// writes exactly one line — the funniest excuse for walking into a meeting
// late, under 199 characters — to /output/entry.txt. The gate takes UTF-8 text
// of 1 to 199 characters that is not only white space, and the judge reads
// exactly the bytes written, so no trailing line end is added.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// First draft (candidates weighed against the judge's brief, in its own order):
//   "Sorry I'm late — my alarm clock went on strike, so I had to negotiate
//      with it before I could leave the house."
//   "Alarm clock on strike" is a tired image (clocks and strikes are an old
//   joke pairing), and "negotiate with it" explains the joke instead of
//   landing it — the laugh arrives as a labour dispute, not a punchline.
//   Second candidate: the calendar booking a meeting with myself about being
//   late — the meeting itself is the reason for missing the meeting, a loop
//   with no way out, and the punchline "it ran over" is the most ordinary
//   meeting complaint turned into the excuse.
//   Revision in a second pass: "booked me into a meeting" is slack — "booked
//   a meeting" says the same in fewer words — and "my lateness" is a funnier
//   noun than "being late": it sounds like an agenda item, a condition to be
//   managed, which is exactly what a calendar would schedule a meeting about.
//   The punchline stays on the last three words.
const ENTRY =
  "Sorry I'm late — my calendar booked a meeting with myself about my lateness, and it ran over.";

const length = [...ENTRY].length;
if (
  length < 1 ||
  length > 199 ||
  !/\S/.test(ENTRY) ||
  ENTRY.includes('\n')
) {
  throw new Error(
    `entry is ${length} characters; the gate needs 1 to 199, a single line, with a non-space character`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY);
