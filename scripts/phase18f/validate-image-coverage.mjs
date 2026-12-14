import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const root = process.cwd();
const registerPath = resolve(root, "docs/media-handoff/free-editorial-image-register.csv");
const matrixPath = resolve(root, "docs/media-handoff/free-editorial-image-placement-matrix.csv");
const heritageRegisterPath = resolve(root, "docs/media-handoff/open-access-heritage-image-register.csv");
const heritageMatrixPath = resolve(root, "docs/media-handoff/open-access-heritage-placement-matrix.csv");

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted && char === '"' && text[i + 1] === '"') { value += '"'; i += 1; }
    else if (char === '"') quoted = !quoted;
    else if (char === "," && !quoted) { row.push(value); value = ""; }
    else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[i + 1] === "\n") i += 1;
      row.push(value); value = "";
      if (row.some((cell) => cell.trim())) rows.push(row);
      row = [];
    } else value += char;
  }
  if (value.length || row.length) { row.push(value); rows.push(row); }
  const [header, ...records] = rows;
  return records.map((cells) => Object.fromEntries(header.map((key, index) => [key.trim(), (cells[index] ?? "").trim()])));
}

const register = parseCsv(readFileSync(registerPath, "utf8"));
const matrix = parseCsv(readFileSync(matrixPath, "utf8"));
const heritageRegister = parseCsv(readFileSync(heritageRegisterPath, "utf8"));
const heritageMatrix = parseCsv(readFileSync(heritageMatrixPath, "utf8"));
const byId = new Map(register.map((asset) => [asset["Asset ID"], asset]));
const heritageById = new Map(heritageRegister.map((asset) => [asset["Asset ID"], asset]));
const approved = (asset) => /approved for (?:publication|editorial use)/i.test(asset?.["Final approval status"] ?? "");
const fingerprint = (asset) => asset?.["Original SHA-256 hash"] || `${asset?.["Source platform"]}:${asset?.["Original platform asset ID"]}`;
const heritageApproved = (asset) => asset?.["Record isPublicDomain"] === "true" && /CC0 Open Access/i.test(asset?.["Rights basis"] ?? "") && /Approved for historical editorial\/archive use/i.test(asset?.["Publication status"] ?? "");
const fileHash = (path) => createHash("sha256").update(readFileSync(path)).digest("hex").toUpperCase();
const target = 15;
const blockers = [];
const eligibleIds = new Set();
const requiredEditorialFields = ["Original source-page URL", "Photographer or contributor", "Exact applicable licence", "Official licence URL", "Date downloaded", "Commercial-use eligibility", "Third-party rights review", "Original dimensions", "Original SHA-256 hash", "Optimised output paths", "Optimised SHA-256 hash", "Desktop crop", "Mobile crop"];

for (const asset of register.filter(approved)) {
  const id = asset["Asset ID"];
  let integrityValid = true;
  const missing = requiredEditorialFields.filter((field) => !asset[field]);
  if (!/^https:\/\//i.test(asset["Original source-page URL"] ?? "") || !/^https:\/\//i.test(asset["Official licence URL"] ?? "")) missing.push("valid source/licence URLs");
  if (!/visual screening: pass/i.test(asset["Third-party rights review"] ?? "")) missing.push("documented third-party visual screening decision");
  if (!/^[a-f0-9]{64}$/i.test(asset["Original SHA-256 hash"] ?? "")) missing.push("valid original SHA-256");
  if (missing.length) {
    blockers.push(`${id}: approved without evidence: ${[...new Set(missing)].join(", ")}`);
    integrityValid = false;
  }

  const filename = asset["Original filename"] ?? "";
  const platformId = asset["Original platform asset ID"] ?? "";
  if (!/^\d+$/.test(platformId) || !new RegExp(`^pexels-${platformId}-original\\.(?:jpeg|png)$`).test(filename)) {
    blockers.push(`${id}: original filename does not match the recorded Pexels source ID`);
    integrityValid = false;
  } else {
    const originalPath = resolve(root, "public/media/free-editorial/originals", filename);
    if (!existsSync(originalPath)) {
      blockers.push(`${id}: original photograph is missing`);
      integrityValid = false;
    } else if (/^[a-f0-9]{64}$/i.test(asset["Original SHA-256 hash"] ?? "") && fileHash(originalPath) !== asset["Original SHA-256 hash"].toUpperCase()) {
      blockers.push(`${id}: original SHA-256 mismatch`);
      integrityValid = false;
    }
  }

  const outputs = (asset["Optimised output paths"] ?? "").split(/[;, ]+/).filter((part) => part.startsWith("/"));
  const outputHashes = (asset["Optimised SHA-256 hash"] ?? "").split(/[;, ]+/).filter(Boolean);
  if (!outputs.length) {
    blockers.push(`${id}: approved image has no optimized derivative path`);
    integrityValid = false;
  }
  else {
    if (outputs.length !== outputHashes.length) {
      blockers.push(`${id}: optimized derivative path/hash count mismatch`);
      integrityValid = false;
    }
    for (const [index, output] of outputs.entries()) {
      if (!/^\/media\/free-editorial\/optimized\/fei-\d{4}\.webp$/.test(output)) {
        blockers.push(`${id}: unsafe optimized derivative path`);
        integrityValid = false;
        continue;
      }
      const derivativePath = resolve(root, "public", output.replace(/^\//, ""));
      if (!/^[a-f0-9]{64}$/i.test(outputHashes[index] ?? "")) {
        blockers.push(`${id}: invalid optimized derivative SHA-256`);
        integrityValid = false;
      }
      if (!existsSync(derivativePath)) {
        blockers.push(`${id}: optimized derivative is missing`);
        integrityValid = false;
      } else if (/^[a-f0-9]{64}$/i.test(outputHashes[index] ?? "") && fileHash(derivativePath) !== outputHashes[index].toUpperCase()) {
        blockers.push(`${id}: optimized derivative SHA-256 mismatch`);
        integrityValid = false;
      }
    }
  }
  if (integrityValid) eligibleIds.add(id);
}
const eligible = (asset) => approved(asset) && eligibleIds.has(asset?.["Asset ID"]);

for (const audience of ["men", "boys", "women", "girls"]) {
  const count = new Set(register.filter((asset) => asset.Category?.toLowerCase() === `genz-${audience}` && eligible(asset)).map(fingerprint)).size;
  if (count < target) blockers.push(`${audience}: ${count}/${target} approved distinct images`);
}

const occasionRows = matrix.filter((row) => row.Route?.startsWith("/discover/occasion/"));
const collectionRows = matrix.filter((row) => row.Route?.startsWith("/collections/") && !row.Route.includes("["));
for (const [label, rows] of [["occasion", occasionRows], ["collection/material", collectionRows]]) {
  for (const row of rows) {
    const ids = new Set((row.ProposedAssetId ?? "").split(/[;, ]+/).filter(Boolean));
    const fingerprints = [...ids].filter((id) => eligible(byId.get(id))).map((id) => fingerprint(byId.get(id)));
    if (row.Route === "/collections/maison") {
      for (const placement of heritageMatrix.filter((item) => item.Route === row.Route)) {
        const asset = heritageById.get(placement["Asset ID"]);
        if (heritageApproved(asset)) fingerprints.push(asset["Original SHA-256"]);
      }
    }
    const count = new Set(fingerprints).size;
    if (count < target) blockers.push(`${row.Route}: ${count}/${target} approved distinct ${label} images`);
  }
}

const routes = new Set(matrix.map((row) => row.Route).filter(Boolean));
if (routes.size !== 67) blockers.push(`route inventory: expected 67 distinct route rows, found ${routes.size}`);
if (matrix.length !== routes.size) blockers.push(`route inventory: duplicate placement rows detected (${matrix.length} rows, ${routes.size} unique routes)`);
for (const row of matrix) {
  const ids = (row.ProposedAssetId ?? "").split(/[;, ]+/).filter(Boolean);
  if (!ids.length) {
    if (/unmapped|no suitable|no mapped image/i.test(row.Status ?? "")) blockers.push(`${row.Route}: mapped image section is empty (${row.Status})`);
    continue;
  }
  for (const id of ids) {
  const asset = byId.get(id);
  if (!asset) blockers.push(`${row.Route}: ${id} has no source register record`);
  else if (!eligible(asset)) blockers.push(`${row.Route}: ${id} is not backed by complete, verified publication evidence`);
  else {
    const intendedRoutes = (asset["Intended page"] ?? "").split(/[;, ]+/).filter((route) => route.startsWith("/"));
    if (!intendedRoutes.includes(row.Route)) blockers.push(`${row.Route}: ${id} is not registered for this route`);
  }
  }
}

for (const placement of heritageMatrix) {
  const asset = heritageById.get(placement["Asset ID"]);
  if (!asset) blockers.push(`${placement.Route}: ${placement["Asset ID"]} has no heritage register record`);
  else {
    const required = ["Collection record URL", "Original image URL", "Source institution", "Rights policy URL", "Original filename", "Original SHA-256", "Optimized derivative", "Derivative SHA-256", "Intended context", "Alt text"];
    const missing = required.filter((field) => !asset[field]);
    if (missing.length) blockers.push(`${placement.Route}: ${placement["Asset ID"]} missing heritage provenance fields: ${missing.join(", ")}`);
    if (!heritageApproved(asset)) blockers.push(`${placement.Route}: ${placement["Asset ID"]} lacks record-level CC0 approval evidence`);
    if (!/^https:\/\//i.test(asset["Collection record URL"] ?? "") || !/^https:\/\//i.test(asset["Original image URL"] ?? "") || !/^https:\/\//i.test(asset["Rights policy URL"] ?? "")) blockers.push(`${placement.Route}: ${placement["Asset ID"]} has invalid source/licence URLs`);
    if (!/^[a-f0-9]{64}$/i.test(asset["Original SHA-256"] ?? "") || !/^[a-f0-9]{64}$/i.test(asset["Derivative SHA-256"] ?? "")) blockers.push(`${placement.Route}: ${placement["Asset ID"]} has invalid source or derivative SHA-256`);
    const originalPath = resolve(root, "public/media/open-access/met/originals", asset["Original filename"] ?? "");
    const derivativePath = resolve(root, "public", (asset["Optimized derivative"] ?? "").replace(/^\//, ""));
    if (!existsSync(originalPath)) blockers.push(`${placement.Route}: ${placement["Asset ID"]} original is missing`);
    else if (/^[a-f0-9]{64}$/i.test(asset["Original SHA-256"] ?? "") && fileHash(originalPath) !== asset["Original SHA-256"].toUpperCase()) blockers.push(`${placement.Route}: ${placement["Asset ID"]} original SHA-256 mismatch`);
    if (!existsSync(derivativePath)) blockers.push(`${placement.Route}: ${placement["Asset ID"]} derivative is missing`);
    else if (/^[a-f0-9]{64}$/i.test(asset["Derivative SHA-256"] ?? "") && fileHash(derivativePath) !== asset["Derivative SHA-256"].toUpperCase()) blockers.push(`${placement.Route}: ${placement["Asset ID"]} derivative SHA-256 mismatch`);
  }
}

console.log(`Routes inventoried: ${routes.size}`);
console.log(`Source register records: ${register.length}`);
console.log(`Approved-for-publication assets: ${register.filter(approved).length}`);
console.log(`Heritage-only CC0 assets approved for historical context: ${heritageRegister.filter(heritageApproved).length}`);
console.log(`Mapped placements: ${matrix.filter((row) => row.ProposedAssetId).length}`);
console.log(`Historical archive placements: ${heritageMatrix.length}`);
if (blockers.length) {
  console.error(`IMAGE COVERAGE BLOCKED (${blockers.length} findings)`);
  for (const blocker of blockers) console.error(`- ${blocker}`);
  process.exitCode = 1;
} else {
  console.log("IMAGE COVERAGE PASS");
}
