import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
const html = await readFile("out/index.html", "utf8");
for (const id of ["services", "work", "studio", "partnerships", "contact"])
  assert.ok(html.includes('id="' + id + '"'), id);
for (const [, id] of html.matchAll(/href="#([^"]+)"/g))
  assert.ok(html.includes('id="' + id + '"'), id);
for (const file of [
  "out/robots.txt",
  "out/sitemap.xml",
  "out/404.html",
  "out/art/form.webp",
  "out/art/share.jpg",
])
  await access(file);
assert.ok(html.includes("og:image"));
console.log("Static export, section links and metadata verified.");
