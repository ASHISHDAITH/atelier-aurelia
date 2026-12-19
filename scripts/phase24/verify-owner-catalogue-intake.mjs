import { existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { OWNER_CATALOGUE_CONTRACT_VERSION, validateCatalogueBatch } from "../../lib/catalogue-contract.ts";
import { verifiedProducts } from "../../lib/catalogue.ts";
import { publishedProductSlugs } from "../../lib/security-config.ts";

const root = process.cwd();
const intakeDir = resolve(root, ".cache/phase24-owner-intake");
mkdirSync(intakeDir, { recursive: true });

const ignoredFiles = new Set([
  "readme.md",
  "owner-catalogue-template.json",
  "owner-catalogue-template.csv",
]);

const entries = readdirSync(intakeDir, { withFileTypes: true })
  .filter((entry) => entry.isFile() && !entry.name.startsWith(".") && !ignoredFiles.has(entry.name.toLowerCase()))
  .map((entry) => entry.name)
  .sort();

const jsonFiles = entries.filter((name) => name.toLowerCase().endsWith(".json"));
const csvFiles = entries.filter((name) => name.toLowerCase().endsWith(".csv"));
const otherFiles = entries.filter((name) => !name.toLowerCase().endsWith(".json") && !name.toLowerCase().endsWith(".csv"));

const publicLeakCheckPaths = [
  resolve(root, "public/owner-intake"),
  resolve(root, "public/catalogue-intake"),
  resolve(root, "public/private"),
];
const exposedPublicPaths = publicLeakCheckPaths.filter((p) => existsSync(p));

const allowlisted = new Set(publishedProductSlugs);
const stagedRecords = [];
const parseErrors = [];

for (const file of jsonFiles) {
  try {
    const parsed = JSON.parse(readFileSync(resolve(intakeDir, file), "utf8"));
    const records = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.records) ? parsed.records : null;
    if (!records) {
      parseErrors.push({ file, error: "Expected an array or object with a records array." });
      continue;
    }
    for (const rec of records) stagedRecords.push(rec);
  } catch (err) {
    parseErrors.push({ file, error: err instanceof Error ? err.message : String(err) });
  }
}

const batchResult = validateCatalogueBatch(stagedRecords, allowlisted);

const summary = {
  contractVersion: OWNER_CATALOGUE_CONTRACT_VERSION,
  intakeDirectory: intakeDir,
  publicVerifiedProductsCount: verifiedProducts.length,
  publicAllowlistedSlugsCount: publishedProductSlugs.length,
  exposedPrivateDirsInPublic: exposedPublicPaths.length,
  intakeFilesFound: { json: jsonFiles.length, csv: csvFiles.length, supportingDocs: otherFiles.length },
  parseErrors,
  recordsReceived: batchResult.recordsReceived,
  recordsValidated: batchResult.recordsValidated,
  recordsRejected: batchResult.recordsRejected,
  missingEvidenceCount: batchResult.missingEvidenceCount,
  conflictingEvidenceCount: batchResult.conflictingEvidenceCount,
  awaitingOwnerApproval: batchResult.awaitingOwnerApproval,
  eligibleForPublication: batchResult.eligibleForPublication,
  catalogueReadinessStatus:
    verifiedProducts.length === 0 && batchResult.eligibleForPublication === 0
      ? "BLOCKED — OWNER EVIDENCE REQUIRED (catalogue intentionally empty)"
      : batchResult.eligibleForPublication > 0
        ? "CANDIDATES ELIGIBLE FOR EXPLICIT ALLOWLIST REVIEW"
        : "BLOCKED — ALL STAGED RECORDS FAILED VALIDATION OR APPROVAL GATE",
};

console.log(JSON.stringify(summary, null, 2));
if (parseErrors.length > 0 || exposedPublicPaths.length > 0) process.exit(1);
