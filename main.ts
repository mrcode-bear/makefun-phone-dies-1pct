// Phone Dies at 1%: One-Line Joke Contest
// Entry for make.fun bounty u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.
// Writes exactly one text (at most 140 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "1% battery: I typed 'I'm almost home' one letter per second, then died mid-sentence — my phone's last words were 'seen 23:47'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
