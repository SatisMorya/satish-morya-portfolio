import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync("dist/" + path, "utf8");
const origin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const sitemap = read("sitemap.xml");
const robots = read("robots.txt");
assert.ok(robots.includes("Disallow: /admin/"));
assert.ok(robots.includes(origin + "/sitemap.xml"));
assert.ok(!sitemap.includes("/admin/"));
assert.ok(!sitemap.includes("/projects/view/"));
assert.ok(read("index.html").includes("Satish Morya"));
for (const route of ["", "projects/", "about/", "experience/", "contact/",
  "projects/datanova/", "projects/agrilens/", "projects/superstore/", "projects/house-price/"]) {
  const url = origin + "/" + route;
  assert.ok(sitemap.includes("<loc>" + url + "</loc>"), "Missing sitemap URL " + url);
  assert.ok(read(route + "index.html").includes('rel="canonical" href="' + url + '"'), "Missing canonical " + url);
}
console.log("Verified homepage, canonical links, sitemap and admin exclusions");
