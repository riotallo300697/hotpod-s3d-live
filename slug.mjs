#!/usr/bin/env node
// slug.mjs: prints the URL slug of a line of text.
// Usage: node slug.mjs "<text>"

/** Lower-cases `text` and joins its runs of a-z and 0-9 with one hyphen. */
function slugify(text) {
  return (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).join("-");
}

/** Reports why there is no slug on stderr and sets a failing exit code. */
function refuse(reason) {
  console.error(`slug: ${reason}`);
  process.exitCode = 1;
}

const args = process.argv.slice(2);

if (args.length === 0) {
  refuse('no text given (usage: node slug.mjs "<text>")');
} else if (args.length > 1) {
  refuse("more than one argument: put the whole text in quotes");
} else {
  const slug = slugify(args[0]);
  if (slug) console.log(slug);
  else refuse("nothing to keep: the text has no letter a-z or digit 0-9");
}
