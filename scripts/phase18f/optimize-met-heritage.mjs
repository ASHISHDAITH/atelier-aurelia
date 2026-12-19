import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";

const root = process.cwd();
const recordsPath = resolve(root, "docs/media-handoff/met-open-access-candidates.json");
const candidates = JSON.parse(await readFile(recordsPath, "utf8"));
const descriptions = new Map([
  [16818, "Gold-toned belt buckle with dark enamel scrollwork, photographed against a pale background."],
  [44026, "Several small green jadeite jewellery forms arranged together on a light background."],
  [454408, "A dark beaded necklace with a central pendant and matching elements, photographed on a pale ground."],
  [98598, "Three circular silver-toned jewellery forms arranged on a dark display surface."],
  [98599, "A silver-toned ornament with a row of hanging decorative elements, photographed on black."],
  [104851, "Three small gold-toned cylindrical jewellery components arranged on a pale ground."],
  [105456, "Two red coral strands with pale end fittings arranged horizontally."],
  [124880, "A silver-toned beaded necklace and small matching forms arranged on dark fabric."],
  [124881, "Several circular silver-toned jewellery forms and small components arranged on a pale ground."],
  [124882, "A silver-toned necklace and three circular ring forms arranged on a dark ground."],
  [545728, "Gold jewellery elements with small coloured insets arranged in a curved sequence."],
  [90320, "A fine gold-toned chain necklace shown vertically against a dark background."],
  [169829, "A pale metal jewellery set arranged as necklace, earrings and small matching pieces on black."],
  [256975, "A gold-toned necklace and matching jewellery elements displayed on a light background."],
  [323060, "A small gold jewellery pendant photographed against a pale ground."],
  [326899, "Several small metal jewellery fragments and earring-like forms arranged on a pale ground."],
  [453312, "A gold-toned necklace with small hanging forms and matching jewellery elements on a pale ground."],
]);
const selected = candidates.filter((record) => descriptions.has(record.objectID));
if (selected.length !== descriptions.size) throw new Error(`Expected ${descriptions.size} curated records; found ${selected.length}`);
const originalDir = resolve(root, "public/media/open-access/met/originals");
const optimizedDir = resolve(root, "public/media/open-access/met/optimized");
await mkdir(optimizedDir, { recursive: true });
const output = [];
const registerRows = [];
const placementRows = [];

const csv = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
const sha256 = (buffer) => createHash("sha256").update(buffer).digest("hex").toUpperCase();

for (const record of selected) {
  if (record.isPublicDomain !== true || !record.primaryImage || !record.objectURL) throw new Error(`Missing record-level Open Access evidence for ${record.objectID}`);
  const originalPath = resolve(originalDir, record.localFile);
  const original = await readFile(originalPath);
  const assetId = `MET-${String(record.objectID).padStart(6, "0")}`;
  const filename = `${assetId.toLowerCase()}.webp`;
  const derivativePath = resolve(optimizedDir, filename);
  const derivative = await sharp(originalPath).rotate().resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true }).webp({ quality: 86, effort: 5 }).toBuffer();
  await writeFile(derivativePath, derivative);
  const metadata = await sharp(derivative).metadata();
  const relativePath = `/media/open-access/met/optimized/${filename}`;
  const alt = descriptions.get(record.objectID);
  const item = {
    id: assetId,
    title: record.title,
    objectDate: record.objectDate,
    culture: record.culture,
    medium: record.medium,
    department: record.department,
    objectURL: record.objectURL,
    image: relativePath,
    width: metadata.width,
    height: metadata.height,
    alt,
  };
  output.push(item);
  registerRows.push([
    assetId, record.localFile, relativePath, record.objectURL, record.primaryImage,
    "The Metropolitan Museum of Art", record.accessionNumber, record.title, record.objectDate,
    record.culture, record.medium, record.department, String(record.isPublicDomain), "CC0 Open Access",
    "https://www.metmuseum.org/hubs/open-access", record.localBytes, sha256(original),
    `${metadata.width}x${metadata.height}`, sha256(derivative), "historical Maison archive",
    "Not applicable; no identifiable person visible", alt,
    "Approved for historical editorial/archive use based on record-level isPublicDomain=true; never represent as an Atelier Aurelia product",
  ]);
  placementRows.push([
    "/collections/maison", "The Maison", "Open Access historical archive", assetId,
    "The Met collection object; historical reference only", "The Metropolitan Museum of Art",
    "Contain without crop; centered in a 4:3 desktop frame", "Contain without crop; centered in a 1.12:1 mobile frame",
    "center center", "center center", "The Met object record is public domain and image is Open Access; no modern product identity or specification is implied",
  ]);
}

await writeFile(resolve(root, "lib/met-heritage-data.json"), `${JSON.stringify(output, null, 2)}\n`);
const headers = ["Asset ID", "Original filename", "Optimized derivative", "Collection record URL", "Original image URL", "Source institution", "Accession number", "Object title", "Object date", "Culture", "Museum medium", "Department", "Record isPublicDomain", "Rights basis", "Rights policy URL", "Original bytes", "Original SHA-256", "Derivative dimensions", "Derivative SHA-256", "Intended context", "Model status", "Alt text", "Publication status"];
await writeFile(resolve(root, "docs/media-handoff/open-access-heritage-image-register.csv"), `${headers.map(csv).join(",")}\n${registerRows.map((row) => row.map(csv).join(",")).join("\n")}\n`);
const placementHeaders = ["Route", "Page", "Section", "Asset ID", "Image role", "Source institution", "Desktop crop", "Mobile crop", "Desktop focal point", "Mobile focal point", "Context and rights note"];
await writeFile(resolve(root, "docs/media-handoff/open-access-heritage-placement-matrix.csv"), `${placementHeaders.map(csv).join(",")}\n${placementRows.map((row) => row.map(csv).join(",")).join("\n")}\n`);
console.log(`Curated heritage photographs: ${output.length}`);
console.log(`Originals preserved: ${originalDir}`);
console.log(`WebP derivatives: ${optimizedDir}`);
