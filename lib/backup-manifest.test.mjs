import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import {
  BACKUP_MANIFEST_SCHEMA_VERSION,
  checkCapacityWithHeadroom,
  isTraversalOrUnsafeRelativePath,
  isUnsafeDestinationPath,
  shouldExcludeRelativePath,
  validateBackupManifest,
  verifyRestoredFiles,
} from "../scripts/phase25/validate-backup-manifest.mjs";

function sha(text) {
  return createHash("sha256").update(text).digest("hex").toUpperCase();
}

function sampleManifest(overrides = {}) {
  const bytes = Buffer.byteLength("atelier-aurelia-sample", "utf8");
  return {
    schemaVersion: BACKUP_MANIFEST_SCHEMA_VERSION,
    backupId: "AA-BKP-20261214-TEST",
    timestamp: "2026-12-14T14:30:00Z",
    projectName: "Atelier Aurelia",
    repositoryUrl: "https://github.com/ASHISHDAITH/atelier-aurelia",
    branch: "feat/phase-4c-private-selection",
    gitHead: "a1e7fbec10864ddf32102242d9ac869f10cddf88",
    sourceRoots: ["C:\\jwellery\\atelier-aurelia", "C:\\jwellery\\photo", "C:\\jwellery\\recovery"],
    destination: "E:\\AtelierAurelia-Backups\\2026-12-14_143000",
    destinationClassification: "CLASS A",
    filesIncluded: [
      {
        relativePath: "repo/package.json",
        bytes,
        sha256: sha("atelier-aurelia-sample"),
      },
    ],
    filesExcluded: [],
    fileCount: 1,
    totalBytes: bytes,
    archiveSizeBytes: 2048,
    verificationTimestamp: "2026-12-14T14:31:00Z",
    verificationResult: "PASS",
    restoreDrillResult: "PASS",
    ...overrides,
  };
}

test("validates complete Phase 25 backup manifest cleanly", () => {
  const res = validateBackupManifest(sampleManifest(), {
    protectedRoots: ["C:\\jwellery\\atelier-aurelia", "C:\\jwellery\\photo"],
  });
  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, []);
});

test("rejects duplicate paths in manifest", () => {
  const m = sampleManifest();
  m.filesIncluded = [m.filesIncluded[0], { ...m.filesIncluded[0] }];
  m.fileCount = 2;
  m.totalBytes *= 2;
  const res = validateBackupManifest(m);
  assert.equal(res.valid, false);
  assert.ok(res.errors.some((e) => e.includes("Duplicate path")));
});

test("detects missing source/restored files, truncated files, and wrong checksums", () => {
  const dir = mkdtempSync(join(tmpdir(), "aa-p25-test-"));
  try {
    mkdirSync(join(dir, "repo"), { recursive: true });
    writeFileSync(join(dir, "repo", "package.json"), "atelier-aurelia-sample");
    assert.equal(verifyRestoredFiles(sampleManifest(), dir).ok, true);

    // Truncated file
    writeFileSync(join(dir, "repo", "package.json"), "short");
    const trunc = verifyRestoredFiles(sampleManifest(), dir);
    assert.equal(trunc.ok, false);
    assert.equal(trunc.sizeMismatch.length, 1);

    // Same size, wrong checksum
    writeFileSync(join(dir, "repo", "package.json"), "Xtelier-aurelia-sample");
    const badHash = verifyRestoredFiles(sampleManifest(), dir);
    assert.equal(badHash.ok, false);
    assert.equal(badHash.checksumMismatch.length, 1);

    // Missing file
    rmSync(join(dir, "repo", "package.json"));
    const missing = verifyRestoredFiles(sampleManifest(), dir);
    assert.equal(missing.ok, false);
    assert.equal(missing.missing.length, 1);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("enforces 15% headroom capacity check", () => {
  assert.equal(checkCapacityWithHeadroom(1000, 1149).ok, false);
  assert.equal(checkCapacityWithHeadroom(1000, 1150).ok, true);
});

test("rejects invalid manifest structure, incomplete counts, and interrupted backup status", () => {
  assert.equal(validateBackupManifest(null).valid, false);

  const countMismatch = sampleManifest({ fileCount: 2 });
  assert.equal(validateBackupManifest(countMismatch).valid, false);

  const interrupted = sampleManifest({ status: "INTERRUPTED", verificationResult: "INTERRUPTED" });
  const res = validateBackupManifest(interrupted);
  assert.equal(res.valid, false);
  assert.ok(res.errors.some((e) => e.includes("interrupted")));
});

test("blocks unsafe destination paths and backup/restore traversal paths", () => {
  const protectedRoots = ["C:\\jwellery\\atelier-aurelia", "C:\\jwellery\\photo"];
  assert.equal(isUnsafeDestinationPath("C:\\jwellery\\atelier-aurelia\\backups", protectedRoots), true);
  assert.equal(isUnsafeDestinationPath("C:\\jwellery\\photo", protectedRoots), true);
  assert.equal(isUnsafeDestinationPath("relative\\path", protectedRoots), true);
  assert.equal(isUnsafeDestinationPath("\\\\server\\share\\..", protectedRoots), true);
  assert.equal(isUnsafeDestinationPath("E:\\AtelierAurelia-Backups", protectedRoots), false);

  assert.equal(isTraversalOrUnsafeRelativePath("../secret.txt"), true);
  assert.equal(isTraversalOrUnsafeRelativePath("repo/../../etc/passwd"), true);
  assert.equal(isTraversalOrUnsafeRelativePath("C:\\abs\\file.txt"), true);
  assert.equal(isTraversalOrUnsafeRelativePath("repo/package.json"), false);
});

test("enforces cross-platform Windows and POSIX destination and sibling collision semantics", () => {
  const winRoots = ["C:\\jwellery\\atelier-aurelia", "C:\\jwellery\\photo"];
  const posixRoots = ["/srv/atelier-aurelia", "/srv/photo"];

  // Windows protected roots, descendants, case, trailing separators, dot segments, traversal & siblings
  assert.equal(isUnsafeDestinationPath("C:\\jwellery\\atelier-aurelia", winRoots), true);
  assert.equal(isUnsafeDestinationPath("c:\\JWELLERY\\ATELIER-AURELIA\\backups\\", winRoots), true);
  assert.equal(isUnsafeDestinationPath("C:\\jwellery\\atelier-aurelia\\.\\backups", winRoots), true);
  assert.equal(isUnsafeDestinationPath("C:/jwellery/atelier-aurelia/backups", winRoots), true);
  assert.equal(isUnsafeDestinationPath("C:\\jwellery\\atelier-aurelia-backups", winRoots), false);
  assert.equal(isUnsafeDestinationPath("e:\\AtelierAurelia-Backups\\2026-12-16\\", winRoots), false);
  assert.equal(isUnsafeDestinationPath("E:/AtelierAurelia-Backups/./snap", winRoots), false);
  assert.equal(isUnsafeDestinationPath("E:\\AtelierAurelia-Backups\\..\\secret", winRoots), true);
  assert.equal(isUnsafeDestinationPath("C:relative.txt", winRoots), true);
  assert.equal(isUnsafeDestinationPath("\\\\server\\share\\backups", winRoots), true);
  assert.equal(isUnsafeDestinationPath("//server/share/backups", winRoots), true);

  // POSIX absolute destinations, protected roots, siblings, trailing slash, root '/', traversal & mixed separators
  assert.equal(isUnsafeDestinationPath("/mnt/backup/atelier-aurelia", posixRoots), false);
  assert.equal(isUnsafeDestinationPath("/mnt/backup/./atelier-aurelia/", posixRoots), false);
  assert.equal(isUnsafeDestinationPath("/srv/atelier-aurelia-backups", posixRoots), false);
  assert.equal(isUnsafeDestinationPath("/srv/atelier-aurelia", posixRoots), true);
  assert.equal(isUnsafeDestinationPath("/srv/atelier-aurelia/backups/", posixRoots), true);
  assert.equal(isUnsafeDestinationPath("/", posixRoots), true);
  assert.equal(isUnsafeDestinationPath("/mnt/backup/atelier-aurelia", ["/"]), true);
  assert.equal(isUnsafeDestinationPath("/mnt/backup/../project", posixRoots), true);
  assert.equal(isUnsafeDestinationPath("relative/path", posixRoots), true);
  assert.equal(isUnsafeDestinationPath("/mnt/backup\\secret", posixRoots), true);

  // Cross-flavor safety: Windows manifest validates on Linux and POSIX manifest validates on Windows
  const winOnMixed = validateBackupManifest(sampleManifest({ destination: "E:\\AtelierAurelia-Backups\\2026-12-16" }), {
    protectedRoots: winRoots,
  });
  assert.equal(winOnMixed.valid, true);

  const posixOnMixed = validateBackupManifest(sampleManifest({ destination: "/mnt/backup/atelier-aurelia" }), {
    protectedRoots: [...winRoots, ...posixRoots],
  });
  assert.equal(posixOnMixed.valid, true);
});

test("flags and rejects excluded secret, cache, and startup-log paths", () => {
  for (const blocked of [
    "repo/.env",
    "repo/.env.local",
    "repo/keys/signing.pem",
    "repo/.cache/phase24-owner-intake/owner.json",
    "repo/.vercel/project.json",
    "repo/node_modules/next/index.js",
    "repo/.next/BUILD_ID",
    "repo/docs/phase18f-homepage/startup-logs/verification.jsonl",
  ]) {
    assert.equal(shouldExcludeRelativePath(blocked), true, `Expected exclusion for ${blocked}`);
    const leaked = validateBackupManifest(
      sampleManifest({
        filesIncluded: [{ relativePath: blocked, bytes: 10, sha256: sha("0123456789") }],
        fileCount: 1,
        totalBytes: 10,
      })
    );
    assert.equal(leaked.valid, false);
  }
});
