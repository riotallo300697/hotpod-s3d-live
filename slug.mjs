#!/usr/bin/env node
// slug.mjs: prints the URL slug of the text given as argument.
// Usage: node slug.mjs "Hello, World!"   ->   hello-world

const text = process.argv.slice(2).join(" ");

const slug = text
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

if (!slug) {
  console.error(
    process.argv.length < 3
      ? "slug: no text given. Usage: node slug.mjs \"<text>\""
      : "slug: the text has no letter or digit to keep",
  );
  process.exit(1);
}

console.log(slug);
