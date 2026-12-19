import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, relative, resolve } from "node:path";

const root = process.cwd();
const backupDir = resolve(root, ".cache/phase20-backup");
const stageRestoreDir = resolve(root, ".cache/phase20-restore-verify");
const archivePath = resolve(backupDir, "atelier-aurelia-phase20-media-and-evidence.tar");
const manifestOut = resolve(root, "docs/phase20/media-backup-manifest.json");

function sha256(path) {
  return createHash("sha256").update(readFileSync(path)).digest("hex").toUpperCase();
}

function collectFiles(dir) {
  if (!existsSync(dir)) return [];
  const entries = [];
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) entries.push(...collectFiles(full));
    else if (st.isFile()) {
      entries.push({
        path: relative(root, full).replaceAll("\\", "/"),
        bytes: st.size,
        sha256: sha256(full),
      });
    }
  }
  return entries;
}

const repoGroups = [
  "public/media/free-editorial/originals",
  "public/media/free-editorial/optimized",
  "public/media/open-access/met/originals",
  "public/media/open-access/met/optimized",
  "public/media/phase1",
  "public/media/phase2",
  "docs/media-handoff",
  "docs/phase12",
  "docs/phase20",
];

const repoFiles = [];
for (const rel of repoGroups) {
  for (const file of collectFiles(resolve(root, rel))) {
    // Avoid self-referential hashing of the manifest itself if re-run
    if (file.path === "docs/phase20/media-backup-manifest.json") continue;
    repoFiles.push(file);
  }
}

for (const singleRel of ["docs/media-rights-register.csv", "docs/media-provenance.md", "docs/media-library.md", "lib/free-editorial-media.ts", "lib/met-heritage-data.json", "lib/media-manifest.ts", "lib/catalogue.ts"]) {
  const full = resolve(root, singleRel);
  if (existsSync(full)) {
    const st = statSync(full);
    repoFiles.push({ path: singleRel, bytes: st.size, sha256: sha256(full) });
  }
}

// Read-only audit of C:\jwellery\photo master library (never overwritten or moved)
const masterDir = "C:\\jwellery\\photo";
const masterFiles = existsSync(masterDir)
  ? readdirSync(masterDir).sort().map((name) => {
      const full = join(masterDir, name);
      return { filename: name, bytes: statSync(full).size, sha256: sha256(full) };
    })
  : [];

const totalRepoBytes = repoFiles.reduce((acc, f) => acc + f.bytes, 0);
const totalMasterBytes = masterFiles.reduce((acc, f) => acc + f.bytes, 0);

mkdirSync(backupDir, { recursive: true });
rmSync(stageRestoreDir, { recursive: true, force: true });
mkdirSync(stageRestoreDir, { recursive: true });

// Create local gitignored TAR archive of project media & registers (originals untouched)
const pathsToArchive = [
  "public/media",
  "docs/media-handoff",
  "docs/media-rights-register.csv",
  "docs/media-provenance.md",
  "docs/media-library.md",
  "docs/phase12",
  "docs/phase20/unregistered-originals-audit.csv",
  "lib/free-editorial-media.ts",
  "lib/met-heritage-data.json",
  "lib/media-manifest.ts",
  "lib/catalogue.ts",
].filter((p) => existsSync(resolve(root, p)));

execFileSync("tar", ["-cf", archivePath, ...pathsToArchive], { cwd: root });
const archiveBytes = statSync(archivePath).size;
const archiveSha = sha256(archivePath);

// Run automated extraction & byte/hash verification in isolated temp folder
const firstMetOrig = readdirSync(resolve(root, "public/media/open-access/met/originals")).sort()[0];
const representativeFiles = [
  "public/media/free-editorial/originals/pexels-30541174-original.jpeg",
  "public/media/free-editorial/optimized/fei-0015.webp",
  `public/media/open-access/met/originals/${firstMetOrig}`,
  "public/media/phase1/model-wearing-diamond-necklace-editorial.mp4",
  "docs/media-handoff/free-editorial-image-register.csv",
  "docs/media-rights-register.csv",
];
execFileSync("tar", ["-xf", archivePath, "-C", stageRestoreDir, ...representativeFiles]);

const restoreVerification = representativeFiles.map((rel) => {
  const sourceHash = sha256(resolve(root, rel));
  const restoredHash = sha256(resolve(stageRestoreDir, rel));
  if (sourceHash !== restoredHash) throw new Error(`Restore verification mismatch for ${rel}`);
  return { path: rel, sha256: restoredHash, match: true };
});
rmSync(stageRestoreDir, { recursive: true, force: true });

const manifest = {
  generatedAt: new Date().toISOString(),
  branch: "feat/phase-4c-private-selection",
  masterLibrary: {
    path: masterDir,
    readOnlyVerified: true,
    fileCount: masterFiles.length,
    totalBytes: totalMasterBytes,
    independentOffMachineBackupExists: false,
    files: masterFiles,
  },
  repositoryMediaAndEvidence: {
    fileCount: repoFiles.length,
    totalBytes: totalRepoBytes,
    files: repoFiles,
  },
  localStagedArchive: {
    path: relative(root, archivePath).replaceAll("\\", "/"),
    note: "Gitignored same-drive TAR archive created solely as a local recovery staging artifact; NOT an off-machine or separate physical backup.",
    bytes: archiveBytes,
    sha256: archiveSha,
    representativeRestoreVerified: restoreVerification,
  },
};

mkdirSync(resolve(root, "docs/phase20"), { recursive: true });
writeFileSync(manifestOut, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(JSON.stringify({
  masterCount: masterFiles.length,
  masterBytes: totalMasterBytes,
  repoEvidenceFiles: repoFiles.length,
  repoBytes: totalRepoBytes,
  archiveBytes,
  archiveSha,
  restoreChecksPassed: restoreVerification.length,
}, null, 2));
