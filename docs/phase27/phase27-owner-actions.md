# Phase 27 — Outstanding Owner Actions Before Phase 28 Launch Certification

Local engineering QA, performance lab tuning, accessibility fixes (`axe-core` `0` violations), and responsive checks passed. Commercial launch remains blocked on external owner actions:

1. **External Backup & Encryption (Phase 25 Blocker):** Connect a dedicated encrypted `CLASS A` drive (`>= 1 GB`) + configure encrypted `CLASS B` offsite storage and run `scripts\phase25\create-backup.ps1` + `restore-drill.ps1 -RunAppChecks`. Verify internal Disk `0` BitLocker encryption.
2. **Hosting, Domain, DNS & TLS (Phase 26 Blocker):** Configure production hosting target, verify canonical HTTPS domain (`ATELIER_CANONICAL_ORIGIN`), verify DNS/CAA + TLS certificate + HTTP->HTTPS redirects, and enable `ATELIER_ENABLE_HSTS=true`.
3. **Real-User Field Core Web Vitals Verification:** Once live traffic runs on the verified domain, collect real 75th-percentile field LCP, INP, and CLS metrics (`CrUX` / host observability) — currently `NOT AVAILABLE — DOMAIN / FIELD DATA NOT CONFIGURED`.
4. **Media Rights & Coverage Closure (Phase 23 Blocker):** Resolve the `80` Pexels coverage findings, `30` `AA-*` `UNKNOWN`, `7` Adobe Stock `HOLD`, `FEI-0041` `HOLD`, and `8` unregistered Pexels originals.
5. **Verified Jewellery Product Catalogue (Phase 24 Blocker):** Supply verified SKU, pricing, hallmark assay, gemstone certificates, and cleared commercial product imagery via `.cache/phase24-owner-intake/`.
6. **Human Screen-Reader Sign-Off (Optional Best Practice):** Optionally run a manual NVDA/VoiceOver walkthrough on `/` and `/collections/women` before Phase 28 sign-off.
