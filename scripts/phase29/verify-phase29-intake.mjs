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

function checkPublicUnverifiedRendering() {
  const disallowedPattern = /\/media\/phase[12]\/|["'`](?:AA-\d{4}|FEI-0001|FEI-0010|FEI-0011|FEI-0012|FEI-0013|FEI-0028|FEI-0041)["'`]/g;
  const hits = [];
  for (const dir of ["app", "components"]) {
    const walk = (d) => {
      for (const ent of readdirSync(path.join(root, d), { withFileTypes: true })) {
        const rel = path.join(d, ent.name);
        if (ent.isDirectory()) walk(rel);
        else if (/\.(ts|tsx|css)$/.test(ent.name)) {
          const text = readFileSync(path.join(root, rel), "utf8");
          for (const m of text.matchAll(disallowedPattern)) {
            hits.push({ file: rel.replaceAll("\\", "/"), match: m[0] });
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

let committedLaunchDecision = null;
try {
  committedLaunchDecision = JSON.parse(readFileSync(path.join(root, "docs", "enquiry-led-editorial-launch-decision.json"), "utf8"));
} catch {
  committedLaunchDecision = null;
}
const privateLaunchModelSelection =
  typeof launchModel?.selectedLaunchModel === "string" &&
  launchModel.selectedLaunchModel.trim() !== "" &&
  launchModel.selectedLaunchModel !== "UNDECIDED"
    ? launchModel.selectedLaunchModel
    : null;
const launchModelSelected =
  privateLaunchModelSelection ??
  (committedLaunchDecision?.selectionState === "OWNER_SELECTED_NOT_RELEASE_AUTHORIZED"
    ? committedLaunchDecision.selectedLaunchModel
    : "UNDECIDED");
const enquiryPagePresent = existsSync(path.join(root, "app", "enquire", "page.tsx"));
const enquiryEndpointPresent = existsSync(path.join(root, "app", "api", "enquiries", "route.ts"));

const receivedRows = [];
for (const file of [...mediaFiles, ...catExtraFiles]) {
  receivedRows.push({
    Workstream: file.includes("01-media-rights") ? "Media Rights" : "Jewellery Catalogue",
    FileOrEvidence: file,
    Verified: "PENDING_REVIEW",
  });
}

const missingItems = [
  ["Media Rights", "Any non-approved legacy, held, or rejected asset proposed for future publication", "Keep it excluded unless authentic source, licence, release and placement evidence is reviewed and recorded", "NOT REQUIRED FOR V1 WHILE EXCLUDED"],
  ["Media Coverage", "Full 15-image-per-group quota across the 44-route taxonomy (80 findings)", "Deferred for enquiry-led v1; keep only approved media in the selected public routes and revisit route coverage in a later art-direction pass", "DEFERRED — NOT A V1 RELEASE BLOCKER"],
  ["Jewellery Catalogue", "Verified SKUs, prices, assays, gem certificates and commercial product photos", "Keep catalogue empty and product allowlist closed for enquiry-led v1; collect evidence only before any future product/ecommerce scope", "OUT OF SCOPE — FUTURE ECOMMERCE ONLY"],
  ["Enquiry Channel", "Verified public recipient, /enquire page, server-side submission endpoint and tested delivery", "Complete support contact evidence, implement and test the enquiry flow, and configure the selected delivery provider without committing secrets", "BLOCKS ENQUIRY-LED V1"],
  ["Business Identity", "Legal entity name, authentic registration/tax evidence where applicable, address and operating jurisdiction", "Complete 04-business/legal-identity-template.json and attach authentic evidence in owner-approvals/", "BLOCKS PUBLIC BUSINESS DISCLOSURE"],
  ["Customer Policies", "Counsel-approved privacy, website terms, business/contact disclosure and enquiry/support terms", "Have counsel in the confirmed jurisdiction assess the 9 drafts, approve the applicable policies and keep unrelated commerce policies unpublished until offered", "BLOCKS PERSONAL-DATA COLLECTION / ENQUIRY LAUNCH"],
  ["Backup & DR", "Independent encrypted CLASS A physical drive, CLASS B offsite copy and restore evidence", "Attach a separate drive, protect the unencrypted ZIP with encryption at rest, run create-backup.ps1, verify and restore-drill; create and verify an encrypted offsite copy", "BLOCKS RELEASE BACKUP GATE"],
  ["Hosting", "Verified host, compatible runtime, canonical domain, DNS, TLS/HSTS and monitoring", "Complete target-runtime compatibility checks, configure the owner-controlled domain and secrets, then verify protected preview behaviour", "BLOCKS PRODUCTION DEPLOYMENT"],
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
  launchModelSelected,
  launchModelSelectionState: launchModel?.selectedLaunchModel
    ? "RECORDED_IN_PRIVATE_OWNER_INTAKE"
    : committedLaunchDecision?.selectionState ?? "UNDECIDED",
  formalLaunchModelIntakeCompleted: Boolean(privateLaunchModelSelection),
  catalogueOutOfScopeForLaunch: launchModelSelected === "ENQUIRY_LED_EDITORIAL",
  enquiryPagePresent,
  enquiryEndpointPresent,
  enquiryChannelReady: Boolean(enquiryPagePresent && enquiryEndpointPresent && supportTemplate?.supportEmail),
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
