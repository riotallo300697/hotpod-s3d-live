# Architecture

One file, `slug.mjs`, run with Node.js 20 or later: it reads the text from its first argument and prints its slug on
standard output. No dependency, no configuration.

## Rounds

1. **The slug** (the only round): `node slug.mjs "<text>"` prints the slug; bad input is refused with a reason.
