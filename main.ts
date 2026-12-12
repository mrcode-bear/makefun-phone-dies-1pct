// makefun-phone-dies-1pct — repair pass, written directly in this session.
//
// One joke, one line, one dying phone. The gate allows at most 140
// characters in /output/entry.txt, so this program validates its joke
// against that budget first and only then writes it out, UTF-8, with no
// trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

// Character budget imposed by the bounty gate.
const LIMIT = 140;

// The runner reads the joke from this exact path.
const OUTPUT_DIR = "/output";
const ENTRY_FILE = `${OUTPUT_DIR}/entry.txt`;

// The panic of typing a goodbye text at 1% battery, resolved by the
// coldest possible epitaph: a "seen" timestamp.
const JOKE =
  "1% battery: I typed 'I'm almost home' one letter per second, then died mid-sentence — my phone's last words were 'seen 23:47'.";

/**
 * Mirror the gate locally: reject an empty entry, any embedded newline,
 * or anything over the character limit, with a clear error message.
 */
function assertGate(text: string): void {
  if (text.length === 0) throw new Error("joke is empty");
  if (/[\r\n]/.test(text)) throw new Error("joke must be one line");
  if (text.length > LIMIT) {
    throw new Error(`joke runs ${text.length} chars, over the ${LIMIT} limit`);
  }
}

assertGate(JOKE);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(ENTRY_FILE, JOKE, "utf8");
