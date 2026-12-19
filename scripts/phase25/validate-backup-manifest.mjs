import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

export const BACKUP_MANIFEST_SCHEMA_VERSION = "2026-12-14.phase25.v1";

export const DESTINATION_CLASSES = new Set([
  "CLASS A",
  "CLASS B",
  "CLASS C",
  "CLASS D",
]);

const EXCLUDED_PATTERNS = [
  /(^|\/)\.env(\.|$)/i,
  /\.(key|pem|pfx|p12|crt|p8)$/i,
  /(^|\/)(\.vercel|\.cache|\.next|node_modules|chrome-profile)(\/|$)/i,
  /(^|\/)tsconfig\.tsbuildinfo$/i,
  /(^|\/)docs\/phase18f-homepage\/startup-logs(\/|$)/i,
  /(^|\/)scratch(\/|$)/i,
  /\.(log|jsonl|tmp|bak)$/i,
];

export function shouldExcludeRelativePath(relPath) {
  const norm = String(relPath ?? "").replaceAll("\\", "/").replace(/^\.\//, "");
  return EXCLUDED_PATTERNS.some((re) => re.test(norm));
}

export function isTraversalOrUnsafeRelativePath(relPath) {
  if (typeof relPath !== "string" || !relPath.trim()) return true;
  if (relPath.includes("\0") || relPath.startsWith("/") || relPath.startsWith("\\")) return true;
  if (/^[A-Za-z]:/.test(relPath)) return true;
  const parts = relPath.replaceAll("\\", "/").split("/");
  return parts.some((p) => p === ".." || p === "");
}

function classifyAbsolutePath(rawPath) {
  if (typeof rawPath !== "string" || !rawPath.trim()) return null;
  if (rawPath.includes("\0") || /[\u0001-\u001F]/.test(rawPath)) return null;
  if (rawPath.startsWith("\\\\") || rawPath.startsWith("//")) return null;

  const rawSegments = rawPath.split(/[\\/]+/);
  if (rawSegments.some((segment) => segment === "..")) return null;

  if (/^[A-Za-z]:[\\/]/.test(rawPath)) {
    const winInput = rawPath.replaceAll("/", "\\");
    const norm = path.win32.normalize(winInput);
    const parsed = path.win32.parse(norm);
    if (!parsed.root || !path.win32.isAbsolute(norm)) return null;
    const trimmed = norm.length > parsed.root.length ? norm.replace(/\\+$/, "") : parsed.root;
    const comparable = trimmed.toLowerCase();
    return { flavor: "win32", comparable, sep: "\\" };
  }

  if (/^[A-Za-z]:/.test(rawPath)) return null;

  if (rawPath.startsWith("/")) {
    if (rawPath.includes("\\")) return null;
    const norm = path.posix.normalize(rawPath);
    if (!path.posix.isAbsolute(norm)) return null;
    const comparable = norm === "/" ? "/" : norm.replace(/\/+$/, "");
    return { flavor: "posix", comparable, sep: "/" };
  }

  return null;
}

function withTrailingSeparator(info) {
  return info.comparable.endsWith(info.sep) ? info.comparable : `${info.comparable}${info.sep}`;
}

export function isUnsafeDestinationPath(destPath, protectedRoots = []) {
  const destInfo = classifyAbsolutePath(destPath);
  if (!destInfo) return true;

  for (const root of protectedRoots) {
    const rootInfo = classifyAbsolutePath(root);
    if (!rootInfo) return true;
    if (destInfo.flavor !== rootInfo.flavor) continue;

    if (destInfo.comparable === rootInfo.comparable) return true;
    if (destInfo.comparable.startsWith(withTrailingSeparator(rootInfo))) return true;
    if (rootInfo.comparable.startsWith(withTrailingSeparator(destInfo))) return true;
  }
  return false;
}

export function checkCapacityWithHeadroom(estimatedBytes, freeBytes, headroomRatio = 0.15) {
  const requiredBytes = Math.ceil(Number(estimatedBytes) * (1 + headroomRatio));
  const ok = Number.isFinite(estimatedBytes) && Number.isFinite(freeBytes) && estimatedBytes >= 0 && freeBytes >= requiredBytes;
  return { ok, estimatedBytes, requiredBytes, freeBytes, headroomRatio };
}

export function computeFileSha256(filePath) {
  return createHash("sha256").update(readFileSync(filePath)).digest("hex").toUpperCase();
}

export function validateBackupManifest(manifest, options = {}) {
  const errors = [];
  if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)) {
    return { valid: false, errors: ["Manifest must be a non-null JSON object."] };
  }

  const requiredStrings = [
    "schemaVersion",
    "backupId",
    "timestamp",
    "projectName",
    "repositoryUrl",
    "branch",
    "gitHead",
    "destination",
    "destinationClassification",
    "verificationResult",
    "restoreDrillResult",
  ];
  for (const key of requiredStrings) {
    if (typeof manifest[key] !== "string" || !manifest[key].trim()) {
      errors.push(`Missing or empty string field: ${key}`);
    }
  }

  if (manifest.status === "INTERRUPTED" || manifest.verificationResult === "INTERRUPTED") {
    errors.push("Backup status indicates an interrupted or incomplete run.");
  }

  if (!DESTINATION_CLASSES.has(manifest.destinationClassification)) {
    errors.push(`Invalid destinationClassification: ${String(manifest.destinationClassification)}`);
  }

  const protectedRoots = options.protectedRoots ?? [];
  if (typeof manifest.destination === "string" && protectedRoots.length > 0 && isUnsafeDestinationPath(manifest.destination, protectedRoots)) {
    errors.push(`Unsafe destination path collides with protected root: ${manifest.destination}`);
  }

  if (!Array.isArray(manifest.sourceRoots) || manifest.sourceRoots.length === 0) {
    errors.push("sourceRoots must be a non-empty array.");
  }
  if (!Array.isArray(manifest.filesIncluded) || manifest.filesIncluded.length === 0) {
    errors.push("filesIncluded must be a non-empty array.");
  }
  if (!Array.isArray(manifest.filesExcluded)) {
    errors.push("filesExcluded must be an array.");
  }

  const seenPaths = new Set();
  let summedBytes = 0;
  if (Array.isArray(manifest.filesIncluded)) {
    for (const entry of manifest.filesIncluded) {
      if (!entry || typeof entry !== "object") {
        errors.push("Each filesIncluded entry must be an object.");
        continue;
      }
      if (isTraversalOrUnsafeRelativePath(entry.relativePath)) {
        errors.push(`Unsafe or traversal path in filesIncluded: ${String(entry.relativePath)}`);
      }
      if (shouldExcludeRelativePath(entry.relativePath)) {
        errors.push(`Excluded secret or cache path leaked into filesIncluded: ${String(entry.relativePath)}`);
      }
      if (seenPaths.has(entry.relativePath)) {
        errors.push(`Duplicate path in manifest: ${String(entry.relativePath)}`);
      }
      seenPaths.add(entry.relativePath);
      if (typeof entry.bytes !== "number" || !Number.isInteger(entry.bytes) || entry.bytes < 0) {
        errors.push(`Invalid byte size for ${String(entry.relativePath)}`);
      } else {
        summedBytes += entry.bytes;
      }
      if (typeof entry.sha256 !== "string" || !/^[A-F0-9]{64}$/i.test(entry.sha256)) {
        errors.push(`Invalid SHA-256 digest for ${String(entry.relativePath)}`);
      }
    }
  }

  if (manifest.fileCount !== (Array.isArray(manifest.filesIncluded) ? manifest.filesIncluded.length : -1)) {
    errors.push(`fileCount (${String(manifest.fileCount)}) does not match filesIncluded.length (${String(manifest.filesIncluded?.length)})`);
  }
  if (manifest.totalBytes !== summedBytes) {
    errors.push(`totalBytes (${String(manifest.totalBytes)}) does not equal summed entry bytes (${summedBytes})`);
  }

  return { valid: errors.length === 0, errors };
}

export function verifyRestoredFiles(manifest, targetRootDir) {
  const missing = [];
  const sizeMismatch = [];
  const checksumMismatch = [];
  const pathErrors = [];

  const manifestCheck = validateBackupManifest(manifest);
  if (!manifestCheck.valid) {
    return { ok: false, checked: 0, missing, sizeMismatch, checksumMismatch, pathErrors: manifestCheck.errors };
  }

  const resolvedBase = path.resolve(targetRootDir);
  const baseWithSep = resolvedBase.endsWith(path.sep) ? resolvedBase : `${resolvedBase}${path.sep}`;
  for (const entry of manifest.filesIncluded) {
    if (isTraversalOrUnsafeRelativePath(entry.relativePath)) {
      pathErrors.push(entry.relativePath);
      continue;
    }
    const full = path.resolve(resolvedBase, ...entry.relativePath.replaceAll("\\", "/").split("/"));
    if (full !== resolvedBase && !full.startsWith(baseWithSep)) {
      pathErrors.push(entry.relativePath);
      continue;
    }
    if (!existsSync(full)) {
      missing.push(entry.relativePath);
      continue;
    }
    const actualSize = statSync(full).size;
    if (actualSize !== entry.bytes) {
      sizeMismatch.push({ path: entry.relativePath, expected: entry.bytes, actual: actualSize });
      continue;
    }
    const actualHash = computeFileSha256(full);
    if (actualHash !== entry.sha256.toUpperCase()) {
      checksumMismatch.push({ path: entry.relativePath, expected: entry.sha256.toUpperCase(), actual: actualHash });
    }
  }

  return {
    ok: missing.length === 0 && sizeMismatch.length === 0 && checksumMismatch.length === 0 && pathErrors.length === 0,
    checked: manifest.filesIncluded.length,
    missing,
    sizeMismatch,
    checksumMismatch,
    pathErrors,
  };
}

if (import.meta.url === `file:///${process.argv[1]?.replaceAll("\\", "/")}`) {
  const args = process.argv.slice(2);
  const manifestPath = args[0];
  const verifyDir = args[1];
  if (!manifestPath || !existsSync(manifestPath)) {
    console.error("Usage: node validate-backup-manifest.mjs <backup-manifest.json> [verify-dir]");
    process.exit(1);
  }
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8").replace(/^\uFEFF/, ""));
  const schemaResult = validateBackupManifest(manifest, {
    protectedRoots: ["C:\\jwellery\\atelier-aurelia", "C:\\jwellery\\photo"],
  });
  let fileResult = null;
  if (schemaResult.valid && verifyDir) {
    fileResult = verifyRestoredFiles(manifest, verifyDir);
  }
  const ok = schemaResult.valid && (!fileResult || fileResult.ok);
  console.log(JSON.stringify({ ok, schemaResult, fileResult }, null, 2));
  process.exit(ok ? 0 : 1);
}
