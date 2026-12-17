import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
const map = await readFile("out/sitemap.xml", "utf8");
const urls = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
);
assert.equal(urls.length, 14);
for (const url of urls) {
  const html = await readFile("out" + url + "index.html", "utf8");
  assert.ok(html.includes("<h1"));
  assert.ok(!html.includes("mailto:"));
  for (const [, href] of html.matchAll(/href="(\/[^"?#]*)"/g)) {
    await access("out" + href + (href.endsWith("/") ? "index.html" : ""));
  }
}
console.log(
  "Verified metadata routes and internal links on " + urls.length + " pages.",
);
