import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";

const root = process.cwd();
const objects = JSON.parse(readFileSync(resolve(root, "lib/met-heritage-data.json"), "utf8"));
const candidates = JSON.parse(readFileSync(resolve(root, "docs/media-handoff/met-open-access-candidates.json"), "utf8"));
const registerText = readFileSync(resolve(root, "docs/media-handoff/open-access-heritage-image-register.csv"), "utf8");
const placementText = readFileSync(resolve(root, "docs/media-handoff/open-access-heritage-placement-matrix.csv"), "utf8");
const parseCsv = (text) => {
  const rows = []; let row = []; let cell = ""; let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted && char === '"' && text[i + 1] === '"') { cell += '"'; i += 1; }
    else if (char === '"') quoted = !quoted;
    else if (char === "," && !quoted) { row.push(cell); cell = ""; }
    else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[i + 1] === "\n") i += 1;
      row.push(cell); cell = ""; if (row.some((value) => value.trim())) rows.push(row); row = [];
    } else cell += char;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  const [headers, ...records] = rows;
  return records.map((record) => Object.fromEntries(headers.map((header, index) => [header.trim(), (record[index] ?? "").trim()])));
};
const register = parseCsv(registerText);
const placements = parseCsv(placementText);
const hash = (buffer) => createHash("sha256").update(buffer).digest("hex").toUpperCase();
const errors = [];
if (objects.length !== 17 || register.length !== 17 || placements.length !== 17) errors.push(`expected 17 records and placements; data=${objects.length}, register=${register.length}, matrix=${placements.length}`);
if (candidates.length !== 22) errors.push(`expected 22 acquired Met candidate originals; found ${candidates.length}`);
for (const candidate of candidates) {
  const candidatePath = resolve(root, "public/media/open-access/met/originals", candidate.localFile);
  if (candidate.isPublicDomain !== true || !existsSync(candidatePath) || hash(readFileSync(candidatePath)) !== candidate.localSha256) errors.push(`Met object ${candidate.objectID}: original missing, not public domain, or SHA-256 mismatch`);
}
if (new Set(register.map((row) => row["Original SHA-256"])).size !== register.length) errors.push("duplicate source-image fingerprints found");
for (const row of register) {
  if (row["Record isPublicDomain"] !== "true" || row["Rights basis"] !== "CC0 Open Access") errors.push(`${row["Asset ID"]}: missing record-level CC0 evidence`);
  const originalPath = resolve(root, "public/media/open-access/met/originals", row["Original filename"]);
  const derivativePath = resolve(root, "public", row["Optimized derivative"].replace(/^\//, ""));
  if (!existsSync(originalPath) || hash(readFileSync(originalPath)) !== row["Original SHA-256"]) errors.push(`${row["Asset ID"]}: original missing or SHA-256 mismatch`);
  if (!existsSync(derivativePath) || hash(readFileSync(derivativePath)) !== row["Derivative SHA-256"]) errors.push(`${row["Asset ID"]}: derivative missing or SHA-256 mismatch`);
  const metadata = await sharp(derivativePath).metadata().catch(() => null);
  if (!metadata?.width || !metadata?.height || `${metadata.width}x${metadata.height}` !== row["Derivative dimensions"]) errors.push(`${row["Asset ID"]}: derivative dimensions mismatch`);
}
if (new Set(placements.map((row) => row["Asset ID"])).size !== 17 || placements.some((row) => row.Route !== "/collections/maison")) errors.push("heritage placement matrix is duplicated or points outside Maison");
if (errors.length) { console.error(`HERITAGE INTEGRITY FAIL (${errors.length})`); errors.forEach((error) => console.error(`- ${error}`)); process.exitCode = 1; }
else console.log("HERITAGE INTEGRITY PASS: 22/22 acquired Met originals and public-domain flags verified; 17 distinct curated CC0 records, derivatives, dimensions, and Maison-only placements verified.");
