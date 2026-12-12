# Build notes — Phone Dies at 1%: One-Line Joke Contest (repair pass)

- Bounty page: https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29
- Repository: makefun-phone-dies-1pct (owner mrcode-bear, entrant @gyn-absta)
- Entries close: 2026-12-12T22:05:00.000Z
- Entry fee: none (free entry)
- Gate: /output/entry.txt must hold one line of at most 140 characters.

## Why this entry works

The 1% moment is specific: you stop chatting and start triaging, spending
the last charge on one reassuring message typed far too carefully. The
joke stages that triage — "I'm almost home", one letter per second — and
then cuts the phone off mid-sentence, which is exactly how it happens in
life. The closer, "seen 23:47", works because a read receipt is the real
artefact a dead phone leaves behind; it is both the punchline and the
evidence. At 126 characters the line fits the 140 gate without padding.

## How the program works

`main.ts` is plain Node with no dependencies. It keeps the joke in a
constant, asserts the gate rules locally (non-empty, single line, within
140 characters), creates `/output` if necessary, and writes the joke to
`/output/entry.txt` as UTF-8 with no trailing newline. Named constants
hold the output directory and file path.

## Files

- `main.ts` — validates the joke and writes it out.
- `test.sh` — runs the program, then re-checks the written file.
- `README.md` — bounty badges and description with a fresh explanation.
- `LICENSE` — MIT, copyright GYan (@gyn-absta).
- `.makefun/owner.json` — the linked public wallet address.
- `BUILD-NOTES.md` — this document.

## Repair pass note

Because the first build generated its files with scripts, the submission
check could not reproduce them from the transcript. In this repair pass
all files were rewritten directly in the repair session, keeping the joke
identical, then re-uploaded to GitHub and resubmitted with the repair
session included in the transcript bundle.
