import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const htmlPath = resolve(process.cwd(), ".next/server/app/collections/maison.html");
const html = await readFile(htmlPath, "utf8");
const imageRefs = new Set(html.match(/met-\d+\.webp/g) ?? []);
const checks = {
  prerenderedMaisonRoute: html.length > 0,
  archiveHeading: html.includes("Forms kept"),
  historicalContext: html.includes("historical") && html.includes("not product listings"),
  distinctLocalImages: imageRefs.size === 17,
};
for (const [name, passed] of Object.entries(checks)) console.log(`${name}: ${passed ? "PASS" : "FAIL"}`);
console.log(`Distinct Met image references: ${imageRefs.size}`);
if (Object.values(checks).some((passed) => !passed)) process.exitCode = 1;
