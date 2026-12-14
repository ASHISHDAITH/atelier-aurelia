import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import sharp from "sharp";

const root = process.cwd();
const intakeDir = resolve(root, ".cache/phase21-intake");
const candCsvPath = resolve(root, "docs/phase21/phase21-candidate-register.csv");
const feiCsvPath = resolve(root, "docs/media-handoff/free-editorial-image-register.csv");
const existingOrigDir = resolve(root, "public/media/free-editorial/originals");

function parseCsv(text) {
  const rows = []; let row = []; let cell = ""; let q = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (q && ch === '"' && text[i + 1] === '"') { cell += '"'; i += 1; }
    else if (ch === '"') q = !q;
    else if (ch === "," && !q) { row.push(cell); cell = ""; }
    else if ((ch === "\n" || ch === "\r") && !q) {
      if (ch === "\r" && text[i + 1] === "\n") i += 1;
      row.push(cell); cell = "";
      if (row.some((v) => v.trim())) rows.push(row);
      row = [];
    } else cell += ch;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  const [h, ...b] = rows;
  return b.map((r) => Object.fromEntries(h.map((k, idx) => [k.trim(), (r[idx] ?? "").trim()])));
}

function sha256(filePath) {
  return createHash("sha256").update(readFileSync(filePath)).digest("hex").toUpperCase();
}

mkdirSync(intakeDir, { recursive: true });
const candidates = parseCsv(readFileSync(candCsvPath, "utf8"));
const candByPlatformId = new Map(candidates.map((c) => [c["Pexels Asset ID"], c]));
const existingReg = parseCsv(readFileSync(feiCsvPath, "utf8"));
const regPlatformIds = new Set(existingReg.map((r) => r["Original platform asset ID"]).filter(Boolean));
const existingHashes = new Set(
  readdirSync(existingOrigDir)
    .filter((name) => /\.(jpe?g|png|webp)$/i.test(name))
    .map((name) => sha256(join(existingOrigDir, name)))
);

const intakeFiles = readdirSync(intakeDir)
  .filter((name) => !name.startsWith(".") && name.toLowerCase() !== "readme.md")
  .sort();

if (!intakeFiles.length) {
  console.log("Phase 21 intake directory is ready and currently empty:", intakeDir);
  console.log("Expected files e.g.: pexels-29609196-original.jpeg, pexels-15684184-original.jpeg, pexels-36160928-original.jpeg");
  process.exit(0);
}

const results = [];
for (const name of intakeFiles) {
  const full = join(intakeDir, name);
  if (!statSync(full).isFile()) continue;
  const idMatch = name.match(/(?:^|\D)(\d{6,10})(?:\D|$)/);
  const platformId = idMatch?.[1] ?? null;
  const ext = extname(name).toLowerCase();
  const buf = readFileSync(full);
  const hash = createHash("sha256").update(buf).digest("hex").toUpperCase();
  const meta = await sharp(buf).metadata();
  const str = buf.toString("latin1");
  const xmpMatch = str.match(/<x:xmpmeta[\s\S]*?<\/x:xmpmeta>/i);
  const cand = platformId ? candByPlatformId.get(platformId) : null;
  const blockedDecision = cand && /^(REJECT|HOLD)/i.test(cand.Decision || "") ? cand.Decision : null;

  results.push({
    filename: name,
    detectedPexelsId: platformId,
    candidateId: cand?.["Candidate ID"] ?? null,
    candidateDecision: cand?.Decision ?? "NOT_IN_PHASE21_CANDIDATE_REGISTER",
    blockedHoldOrReject: blockedDecision,
    alreadyRegisteredId: platformId ? regPlatformIds.has(platformId) : false,
    duplicateOriginalHash: existingHashes.has(hash),
    canonicalTargetFilename: platformId ? `pexels-${platformId}-original${ext === ".png" ? ".png" : ".jpeg"}` : null,
    bytes: buf.length,
    dimensions: `${meta.width}x${meta.height}`,
    format: meta.format,
    sha256: hash,
    hasExif: Boolean(meta.exif),
    hasIptc: Boolean(meta.iptc),
    hasXmp: Boolean(meta.xmp),
    xmpSnippet: xmpMatch ? xmpMatch[0].replace(/\s+/g, " ").slice(0, 400) : null,
  });
}

console.log(JSON.stringify({ checked: results.length, files: results }, null, 2));
