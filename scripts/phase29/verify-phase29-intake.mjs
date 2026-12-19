import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { verifiedProducts } from "../../lib/catalogue.ts";
import { publishedProductSlugs } from "../../lib/security-config.ts";

const root = process.cwd();
const intakeRoot = path.join(root, ".cache", "phase29-owner-intake");
const manifestsDir = path.join(intakeRoot, "05-evidence-manifests");
mkdirSync(manifestsDir, { recursive: true });

function csvEscape(val) {
  const s = String(val ?? "");
  return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}

function listNonTemplateFiles(dirPath, ignoreNames = new Set()) {
  if (!existsSync(dirPath)) return [];
  const results = [];
  for (const ent of readdirSync(dirPath, { withFileTypes: true })) {
    const p = path.join(dirPath, ent.name);
    if (ent.isDirectory()) results.push(...listNonTemplateFiles(p, ignoreNames));
    else if (!ignoreNames.has(ent.name)) results.push(path.relative(root, p).replaceAll("\\", "/"));
  }
  return results;
}


function parseCsvRows(relPath) {
  const text = readFileSync(path.join(root, relPath), "utf8");
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i += 1; }
      else if (ch === '"') inQuotes = false;
      else cell += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === ",") { row.push(cell); cell = ""; }
    else if (ch === "\n") { row.push(cell.replace(/\r$/, "")); rows.push(row); row = []; cell = ""; }
    else cell += ch;
  }
  if (cell.length > 0 || row.length > 0) { row.push(cell.replace(/\r$/, "")); rows.push(row); }
  const headers = rows[0];
  return rows.slice(1).filter((entry) => entry.some(Boolean)).map((entry) =>
    Object.fromEntries(headers.map((key, idx) => [key, entry[idx] ?? ""]))
  );
}

function checkPublicUnverifiedRendering() {
  const rows = parseCsvRows("docs/phase29/media-disposition-register.csv");
  const approvedPublicPaths = new Set(
    rows.filter((row) => row.Disposition === "APPROVED" && row.RenderedInPublicUI === "true")
      .map((row) => row.PublicAssetPath),
  );
  const disallowedIds = new Set([
    ...rows.filter((row) => row.Disposition !== "APPROVED" || row.RenderedInPublicUI !== "true")
      .map((row) => row.AssetID),
    "FEI-0001", "FEI-0010", "FEI-0011", "FEI-0012", "FEI-0013", "FEI-0028", "FEI-0041",
  ]);
  const pathPattern = /(")(\/media\/phase[12]\/[^"\s)]+)\1/g;
  const idPattern = /(")([A-Z]+-\d{4})\1/g;
  const hits = [];

  for (const dir of ["app", "components"]) {
    const walk = (d) => {
      for (const ent of readdirSync(path.join(root, d), { withFileTypes: true })) {
        const rel = path.join(d, ent.name);
        if (ent.isDirectory()) walk(rel);
        else if (/\.(ts|tsx|css)$/.test(ent.name)) {
          const source = readFileSync(path.join(root, rel), "utf8");
          for (const match of source.matchAll(pathPattern)) {
            if (!approvedPublicPaths.has(match[2])) {
              hits.push({ file: rel.replaceAll("\\", "/"), match: match[2] });
            }
          }
          for (const match of source.matchAll(idPattern)) {
            if (disallowedIds.has(match[2])) {
              hits.push({ file: rel.replaceAll("\\", "/"), match: match[2] });
            }
          }
        }
      }
    };
    walk(dir);
  }
  return hits;
}

function readJsonSafe(relPath) {
  const full = path.join(intakeRoot, relPath);
  if (!existsSync(full)) return null;
  try {
    return JSON.parse(readFileSync(full, "utf8"));
  } catch {
    return null;
  }
}

const publicMediaViolations = checkPublicUnverifiedRendering();
const exposedPrivateDirs = ["phase21-intake", "phase24-owner-intake", "phase29-owner-intake"].filter((d) =>
  existsSync(path.join(root, "public", d))
);

const mediaFiles = listNonTemplateFiles(path.join(intakeRoot, "01-media-rights"), new Set(["evidence-register.csv"]));
const catJson = readJsonSafe("02-jewellery-catalogue/catalogue-template.json");
const catExtraFiles = listNonTemplateFiles(
  path.join(intakeRoot, "02-jewellery-catalogue"),
  new Set(["catalogue-template.json", "catalogue-template.csv"])
);
const backupApproval = readJsonSafe("03-backup/backup-approval.json");
const legalIdentity = readJsonSafe("04-business/legal-identity-template.json");
const supportTemplate = readJsonSafe("04-business/customer-support-template.json");
const launchModel = readJsonSafe("04-business/launch-model-template.json");

const receivedRows = [];
for (const file of [...mediaFiles, ...catExtraFiles]) {
  receivedRows.push({
    Workstream: file.includes("01-media-rights") ? "Media Rights" : "Jewellery Catalogue",
    FileOrEvidence: file,
    Verified: "PENDING_REVIEW",
  });
}

const missingItems = [
  ["Media Rights", "Official free-licensed Pexels originals for empty/under-target groups (80 findings)", "Place untouched Pexels originals in .cache/phase29-owner-intake/01-media-rights/source-originals/ or .cache/phase21-intake/", "BLOCKS COMMERCIAL MEDIA COVERAGE"],
  ["Media Rights", "Licences, invoices, and releases for remaining legacy AA-* (AA-0065 owner-attested), FEI-0041, prototype FEI-*, Adobe Stock IDs", "Supply PDFs/receipts in .cache/phase29-owner-intake/01-media-rights/{licences,invoices,creator-releases}/", "BLOCKS FULL COMMERCIAL CLEARANCE"],
  ["Jewellery Catalogue", "Verified owner SKUs, pricing, assays, gem certificates, and commercial product photos", "Populate 02-jewellery-catalogue/catalogue-template.json + supporting certificates", "BLOCKS COMMERCIAL CATALOGUE (0 PRODUCTS)"],
  ["Backup & DR", "Connected encrypted CLASS A physical drive (>= 1 GB) & CLASS B offsite vault", "Attach drive, run scripts/phase25/create-backup.ps1 & restore-drill.ps1, check BitLocker elevated", "BLOCKS DISASTER RECOVERY GATE"],
  ["Business Identity", "Legal entity name, registration/GSTIN, physical address, jurisdiction", "Complete 04-business/legal-identity-template.json + attach registration proofs in owner-approvals/", "BLOCKS COMMERCIAL IDENTITY"],
  ["Business Identity", "Verified customer support email/phone/SLA & selected launch model (Option A or B)", "Complete 04-business/customer-support-template.json & launch-model-template.json", "BLOCKS SUPPORT & TRANSACTION SCOPE"],
  ["Business Identity", "Legal counsel review & owner sign-off on 9 policy drafts", "Review and approve drafts in 04-business/business-policies/ before publishing routes", "BLOCKS LEGAL POLICY COMPLIANCE"],
];

const results = {
  verifiedAt: new Date().toISOString(),
  intakeRoot: ".cache/phase29-owner-intake",
  exposedPrivateDirsInPublic: exposedPrivateDirs.length,
  publicUnverifiedMediaRefs: publicMediaViolations,
  publicVerifiedProductsCount: verifiedProducts.length,
  publicAllowlistedSlugsCount: publishedProductSlugs.length,
  mediaFilesReceived: mediaFiles.length,
  catalogueRecordsReceived: Array.isArray(catJson?.records) ? catJson.records.length : 0,
  catalogueSupportingFilesReceived: catExtraFiles.length,
  backupApprovedByOwner: Boolean(backupApproval?.ownerApproved),
  externalDriveVerified: Boolean(backupApproval?.externalDriveVerified),
  legalEntityCompleted: Boolean(legalIdentity?.legalEntityName),
  supportContactCompleted: Boolean(supportTemplate?.supportEmail),
  launchModelSelected: launchModel?.selectedLaunchModel ?? "UNDECIDED",
  overallStatus: "NO-GO — COMMERCIAL LAUNCH BLOCKED (OWNER EVIDENCE REQUIRED)",
};

writeFileSync(
  path.join(manifestsDir, "received-evidence.csv"),
  [["Workstream", "FileOrEvidence", "Verified"], ...receivedRows.map((r) => [r.Workstream, r.FileOrEvidence, r.Verified])]
    .map((r) => r.map(csvEscape).join(","))
    .join("\n") + "\n",
  "utf8"
);

writeFileSync(
  path.join(manifestsDir, "missing-evidence.csv"),
  [["Workstream", "MissingEvidence", "OwnerAction", "ReleaseImpact"], ...missingItems]
    .map((r) => r.map(csvEscape).join(","))
    .join("\n") + "\n",
  "utf8"
);

writeFileSync(path.join(manifestsDir, "verification-results.json"), JSON.stringify(results, null, 2) + "\n", "utf8");
console.log(JSON.stringify(results, null, 2));

if (exposedPrivateDirs.length > 0 || publicMediaViolations.length > 0) {
  process.exitCode = 1;
}
