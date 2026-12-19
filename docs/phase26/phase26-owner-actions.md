# Phase 26 — Outstanding External Owner Actions

Repository-side security hardening is complete, but commercial hosting, domain, TLS, and earlier launch blockers require owner execution:

1. **Attach & Verify Independent Encrypted Backup (Carried Over from Phase 25):** Connect a dedicated `CLASS A` external drive (`>= 1 GB`) + configure encrypted `CLASS B` offsite storage and run `scripts\phase25\create-backup.ps1` + `restore-drill.ps1 -RunAppChecks`. Verify internal Disk `0` BitLocker encryption from an elevated prompt.
2. **Provision Authorized Production Hosting (`HOSTING CONFIGURATION UNVERIFIED`):** Select hosting provider/project (e.g., Vercel team project linked to `main` after Phase 27/28), set Node.js `22.x`, and supply server env vars without exposing secrets.
3. **Register & Verify Canonical Domain + DNS + TLS (`DOMAIN & TLS UNVERIFIED`):** Configure `ATELIER_CANONICAL_ORIGIN=https://<domain>`, verify DNS/CAA records, HTTPS certificate validity, HTTP->HTTPS redirects, and enable `ATELIER_ENABLE_HSTS=true` only after live HTTPS verification.
4. **Resolve Media & Catalogue Launch Blockers (Carried Over):** Resolve the `80` Pexels image-coverage findings, `30` `AA-*` `UNKNOWN`, `7` Adobe Stock `HOLD`, `FEI-0041` `HOLD`, `8` unregistered Pexels files, and submit owner-verified catalogue SKU/pricing/assay/gemstone evidence via `.cache/phase24-owner-intake/`.
5. **Keep Search Indexing Disabled Until Phase 28:** Maintain `ATELIER_ALLOW_SEARCH_INDEXING=false` and `ATELIER_PHASE28_LAUNCH_APPROVED=false` until Phase 27 QA and Phase 28 commercial sign-off complete.
