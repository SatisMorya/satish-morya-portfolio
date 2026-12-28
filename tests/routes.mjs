import { readdirSync, readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
let n = 0;
for (const file of readdirSync("dist", { recursive: true }).filter((s) =>
  s.endsWith(".html"),
)) {
  const html = readFileSync("dist/" + file, "utf8");
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"?#]*)/g)) {
    const target =
      "dist" +
      decodeURIComponent(path) +
      (path.endsWith("/") ? "index.html" : "");
    assert(existsSync(target), target + " missing from " + file);
    n++;
  }
  if (file.startsWith("admin/")) assert(html.includes("noindex"));
}
console.log("Verified", n, "local references");
