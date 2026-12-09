// Round 3's checks (the same task again: round 2 closed with no entry passing its checks): slug.mjs, run in a child process only (the kit's entry()), never imported.
import { check, harness } from "./lib/harness.mjs";
import { entry, refuses, succeeds } from "./lib/entry.mjs";

const { test, done } = harness();
const slug = entry("node", ["slug.mjs"]);

/** slug.mjs on `text` exits 0 and prints `want` and a newline, nothing else. */
const prints = async (text, want) => {
  const r = await succeeds(slug, [text], `node slug.mjs ${JSON.stringify(text)}`);
  check(r.out === `${want}\n`, `node slug.mjs ${JSON.stringify(text)} printed ${JSON.stringify(r.out)}, expected ${JSON.stringify(`${want}\n`)}`);
};

await test("prints hello-world for Hello, World!", () => prints("Hello, World!", "hello-world"));
await test("lowercases letters and keeps digits", () => prints("Route 66 ABC", "route-66-abc"));
await test("joins words with one hyphen, whatever separates them", () => prints("a  --  b__c...d", "a-b-c-d"));
await test("drops separators at the start and at the end", () => prints("  --Hi there!--  ", "hi-there"));
await test("refuses to run with no text, with a reason on stderr", async () => {
  await prints("ok", "ok");
  await refuses(slug, [], "no text");
});
await test("refuses a text with no letter or digit, with a reason on stderr", async () => {
  await prints("x", "x");
  await refuses(slug, ["!!! ---"], "no letter or digit");
});

done();
