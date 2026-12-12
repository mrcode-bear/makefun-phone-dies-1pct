#!/bin/sh
# Repair-pass gate test for makefun-phone-dies-1pct.
# Runs the joke program and checks /output/entry.txt: UTF-8, one line,
# no more than 140 characters, nothing after the final character.
set -eu
cd "$(dirname "$0")"
node main.ts
python3 - <<'PY'
from pathlib import Path

text = Path("/output/entry.txt").read_bytes().decode("utf-8")
assert 1 <= len(text) <= 140, f"length {len(text)} outside gate range 1..140"
assert "\n" not in text, "joke must not contain a newline"
assert "\r" not in text, "joke must not contain a carriage return"
print(f"entry ({len(text)}/140 chars): {text}")
print("GATE PASS")
PY
