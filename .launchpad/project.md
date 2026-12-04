---
title: hotpod-s3d-live (a live check of Hotpod Assistant)
payout: winner-takes-all
pick: judge
build_hours: 1
reveal_hours: 1
rank_hours: 1
---

# Pitch

A tiny command-line tool that turns a line of text into a URL slug, with no dependency: a small pod for a live check of
Hotpod Assistant's rounds on a working copy of Hotpod.

# Round 1: The slug

prize: 100
criteria:
- Correctness: every example below prints the slug it shows, and a text with nothing to keep is refused with a reason
- Code quality: one small, readable file, with no dependency

Build `slug.mjs`, run with Node.js 20 or later: `node slug.mjs "<text>"` prints the slug of the text on standard
output, then a newline, and exits 0.

The slug keeps the letters `a` to `z` (lower-cased first) and the digits `0` to `9`. Every run of other characters
between them becomes one hyphen, and none is left at the start or at the end.

| Text | Slug |
| --- | --- |
| `Hello, World!` | `hello-world` |
| `Route 66 ABC` | `route-66-abc` |
| `a  --  b__c...d` | `a-b-c-d` |
| `  --Hi there!--  ` | `hi-there` |

With no text, or a text with no letter or digit (`!!! ---`), it prints nothing on standard output, says why on
standard error, and exits with a code other than 0.

## How to run it

`node slug.mjs "Hello, World!"` prints `hello-world`.

- C1 (correctness): run the four examples, then `node slug.mjs` and `node slug.mjs "!!! ---"`. Read the output and the
  messages.
- C2 (code quality): read `slug.mjs`.
