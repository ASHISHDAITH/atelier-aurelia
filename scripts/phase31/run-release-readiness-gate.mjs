import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { verifiedProducts } from "../../lib/catalogue.ts";
import { evaluateIndexingGate } from "../../lib/indexing-policy.ts";
import { publishedProductSlugs } from "../../lib/security-config.ts";

const root = process.cwd();

function runNode(args) {
  return spawnSync("node", args, { cwd: root, encoding: "utf8" });
}

function parseSummaryJson(text) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1 || end < start) return null;
  try {
    return JSON.parse(text.slice(start, end + 1));
  } catch {
    return null;
  }
}

const p21 = runNode(["scripts/phase21/verify-phase21-intake.mjs"]);
const p24 = runNode(["--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "--experimental-strip-types", "scripts/phase24/verify-owner-catalogue-intake.mjs"]);
const p29 = runNode(["--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "--experimental-strip-types", "scripts/phase29/verify-phase29-intake.mjs"]);
const audit = runNode(["scripts/phase27/audit-media-assets.mjs"]);
const heritage = runNode(["scripts/phase18f/verify-open-access-heritage.mjs"]);
const coverage = runNode(["scripts/phase18f/validate-image-coverage.mjs"]);

const drives = spawnSync("powershell", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "scripts/phase25/discover-backup-targets.ps1"], {
  cwd: root,
  encoding: "utf8",
});

const p24Json = parseSummaryJson(p24.stdout);
const p29Json = parseSummaryJson(p29.stdout);
const auditJson = parseSummaryJson(audit.stdout);
const drivesJson = parseSummaryJson(drives.stdout);

const coverageFindings = (coverage.stdout + "\n" + coverage.stderr)
  .split(/\r?\n/)
  .filter((l) => l.startsWith("- ")).length;

const masterPhotosDir = "C:\\jwellery\\photo";
const masterPhotoCount = existsSync(masterPhotosDir)
  ? readdirSync(masterPhotosDir, { withFileTypes: true }).filter((d) => d.isFile()).length
  : 0;

const indexing = evaluateIndexingGate(process.env);

const stagingManifest = path.join(
  process.env.TEMP ?? "",
  "AtelierAurelia-Phase25-Staging",
  "AtelierAurelia-Backups",
  "2026-12-14_144102",
  "backup-manifest.json"
);
const stagingPayload = path.join(
  process.env.TEMP ?? "",
  "AtelierAurelia-Phase25-Staging",
  "AtelierAurelia-Backups",
  "2026-12-14_144102",
  "payload"
);
let stagingValidation = { skipped: true, ok: false, checked: 0 };
if (existsSync(stagingManifest) && existsSync(stagingPayload)) {
  const v = runNode(["scripts/phase25/validate-backup-manifest.mjs", stagingManifest, stagingPayload]);
  const parsed = parseSummaryJson(v.stdout);
  stagingValidation = {
    skipped: false,
    ok: v.status === 0 && Boolean(parsed?.ok),
    checked: parsed?.fileResult?.checked ?? 0,
  };
}

const summary = {
  phase: 31,
  executedAt: new Date().toISOString(),
  media: {
    publicUnverifiedMediaRefs: p29Json?.publicUnverifiedMediaRefs ?? [],
    referencedLocalMediaCount: auditJson?.totalReferencedLocalMedia ?? 0,
    missingOrZeroByteRefs: auditJson?.missingOrZeroByteRefs?.length ?? 0,
    remoteAssetRefs: auditJson?.remoteAssetRefs?.length ?? 0,
    heritageExitCode: heritage.status,
    coverageValidatorExitCode: coverage.status,
    coverageFindingsRemaining: coverageFindings,
    coverageScopeDisposition: p29Json?.launchModelSelected === "ENQUIRY_LED_EDITORIAL"
      ? "DEFERRED — FULL-TAXONOMY IMAGE QUOTA IS OUT OF SCOPE FOR ENQUIRY-LED V1; APPROVED-ONLY PUBLIC MEDIA GATE REMAINS ENFORCED"
      : "BLOCKED — FULL-TAXONOMY COVERAGE REQUIRED FOR COMMERCE SCOPE",
    phase21IntakeExitCode: p21.status,
    newMediaFilesReceived: p29Json?.mediaFilesReceived ?? 0,
    masterPhotoCount,
  },
  catalogue: {
    verifiedProductsCount: verifiedProducts.length,
    publishedProductSlugsCount: publishedProductSlugs.length,
    recordsReceived: p24Json?.recordsReceived ?? 0,
    catalogueSupportingFilesReceived: p29Json?.catalogueSupportingFilesReceived ?? 0,
    scopeDisposition: p29Json?.catalogueOutOfScopeForLaunch
      ? "OUT OF SCOPE FOR ENQUIRY-LED V1 — KEEP EMPTY CATALOGUE AND PRODUCT ALLOWLIST"
      : "REQUIRED FOR FULL ECOMMERCE",
    status: p29Json?.catalogueOutOfScopeForLaunch
      ? "OUT OF SCOPE — ZERO VERIFIED PRODUCTS; EMPTY-CATALOGUE GUARDS RETAINED"
      : p24Json?.catalogueReadinessStatus ?? "BLOCKED",
  },
  backup: {
    selectionStatus: drivesJson?.inventory?.selectionStatus ?? "BLOCKED",
    attachedDrives: (drivesJson?.inventory?.drives ?? []).map((d) => ({
      driveLetter: d.driveLetter,
      classification: d.classification,
      freeBytes: d.freeBytes,
    })),
    estimatedArchiveBytes: drivesJson?.sourceSizes?.estimatedTotalArchiveBytes ?? 0,
    requiredWith15PctHeadroomBytes: drivesJson?.inventory?.requiredWith15PctHeadroomBytes ?? 0,
    stagingValidation,
  },
  business: {
    legalEntityCompleted: Boolean(p29Json?.legalEntityCompleted),
    supportContactCompleted: Boolean(p29Json?.supportContactCompleted),
    launchModelSelected: p29Json?.launchModelSelected ?? "UNDECIDED",
    launchModelSelectionState: p29Json?.launchModelSelectionState ?? "UNDECIDED",
    formalLaunchModelIntakeCompleted: Boolean(p29Json?.formalLaunchModelIntakeCompleted),
    exposedPrivateDirsInPublic: p29Json?.exposedPrivateDirsInPublic ?? 0,
  },
  enquiryChannel: {
    pageRoutePresent: Boolean(p29Json?.enquiryPagePresent),
    submissionEndpointPresent: Boolean(p29Json?.enquiryEndpointPresent),
    channelReady: Boolean(p29Json?.enquiryChannelReady),
  },
  infrastructure: {
    vercelConfigPresent: existsSync(path.join(root, ".vercel")) || existsSync(path.join(root, "vercel.json")),
    envFilesPresent: existsSync(path.join(root, ".env")) || existsSync(path.join(root, ".env.local")),
    indexingAllowed: indexing.indexable,
    robotsDisallowAll: indexing.robotsDisallowAll,
  },
  finalDecision: "NO-GO — COMMERCIAL LAUNCH BLOCKED",
};

mkdirSync(path.join(root, "docs", "phase31"), { recursive: true });
writeFileSync(path.join(root, "docs", "phase31", "phase31-readiness-summary.json"), JSON.stringify(summary, null, 2) + "\n", "utf8");
console.log(JSON.stringify(summary, null, 2));

if (
  summary.media.publicUnverifiedMediaRefs.length > 0 ||
  summary.media.missingOrZeroByteRefs > 0 ||
  summary.media.remoteAssetRefs > 0 ||
  summary.business.exposedPrivateDirsInPublic > 0 ||
  heritage.status !== 0
) {
  process.exitCode = 1;
}
