# Phase 28 — Owner Actions Checklist (Launch Blocker Resolution)

No code deployment, domain change, indexing unlock, or commercial sale should proceed until the **15 `BLOCKED — OWNER ACTION REQUIRED`** gates in [`commercial-launch-certification.csv`](file:///C:/jwellery/atelier-aurelia/docs/phase28/commercial-launch-certification.csv) are resolved with documentary proof:

## Priority 1 — Disaster Recovery & Security Foundations (`GATE-11`, `GATE-12`)

1. **Attach Encrypted External Backup Drive (`CLASS A`, >= `1 GB` recommended):** Run Phase 25 scripts from `C:\jwellery\atelier-aurelia` to back up source, `git bundle`, recovery docs, and all **`98`** untouched masters in `C:\jwellery\photo`, then run `restore-drill.ps1 -RunAppChecks`.
2. **Provision Off-Machine / Offsite Vault (`CLASS B`):** Upload verified SHA-256 checksummed encrypted archives + manifests to independent offsite storage (preserving Phase 25 `CLASS D` local staging untouched).
3. **Verify System Drive Encryption:** Run `manage-bde -status C:` from an elevated Windows Administrator terminal, confirm BitLocker is active, and store recovery keys offline.

## Priority 2 — Legal Identity, Policies & Customer Support (`GATE-04`, `GATE-05`, `GATE-06`, `GATE-10`, `GATE-22`)

4. **Supply Verified Business Identity:** Legal corporate entity name, trade/GSTIN registration number, registered physical address, and governing jurisdiction.
5. **Supply Customer Support Contact & Operating Details:** Verified support email, phone (if offered), hours/SLA, and confirm commercial launch model (full ecommerce checkout vs. enquiry-led catalogue showcase).
6. **Legal Counsel Sign-Off on Policy Pages:** Draft and approve Privacy Policy, Website Terms, Shipping & Insurance Policy, Returns & Refunds Policy, Jewellery Care, Warranty/Hallmarking Disclosure, and Made-to-Order Terms.

## Priority 3 — Media Rights & Contemporary Photography (`GATE-07`, `GATE-08`)

7. **Resolve Legacy `30` `AA-*` Assets (`29` currently rendered):** Supply creator/ownership/licence documentation and model/property releases (`AA-0031`, `AA-0054`, `AA-0057`, `AA-0065`), or replace them with rights-cleared photography.
8. **Resolve Held Assets:** Obtain written Pexels/Anton Pronin attribution clarity (`FEI-0041`), third-party design review (`FEI-0001`, `FEI-0010`–`FEI-0013`, `FEI-0028`), Adobe Stock billing invoices (`7` IDs), or keep excluded.
9. **Clear `80` Strict Coverage Findings (`validate-image-coverage.mjs`):** Download official Pexels/cleared still-life originals into `.cache/phase21-intake/` (starting with `29609196`, `15684184`, `36160928` + empty categories Men, Boys, Girls, Ruby, Sapphire, Platinum) and reach `>= 15` verified originals per required group (`exit 0`).

## Priority 4 — Verified Jewellery Catalogue (`GATE-09`)

10. **Submit Owner Product Dossier in `.cache/phase24-owner-intake/`:** Provide authentic SKU sheets, metal assay hallmarks, gemmological/diamond certificates, approved retail prices, stock status, and commercial product image rights conforming to `lib/catalogue-contract.ts` (`v2026-12-14.v1`), then review & populate `verifiedProducts` and `publishedProductSlugs`.

## Priority 5 — Production Hosting, Domain, DNS, TLS, HSTS & Monitoring (`GATE-03`, `GATE-13`..`GATE-17`, `GATE-19`, `GATE-20`, `GATE-21`)

11. **Provision Hosting & Domain:** Authorize production hosting platform, register domain, configure DNS (`A`/`AAAA`/`CNAME`, `CAA`, SPF/DKIM/DMARC), verify TLS 1.2/1.3, configure server env vars (`ATELIER_CANONICAL_ORIGIN`, `ATELIER_ENABLE_HSTS=true`), set up uptime monitoring/logging + RUM/CrUX, re-run live smoke & QA checks against production HTTPS, and **only after all gates read `PASS`** set `ATELIER_ALLOW_SEARCH_INDEXING=true` and `ATELIER_PHASE28_LAUNCH_APPROVED=true`.
