# Phase 22 — Skill, Agent & Plugin Installation Manifest

**Date:** `2026-12-14`  
**Project:** `C:\jwellery\atelier-aurelia` (`feat/phase-4c-private-selection`)  
**Audited runtime environment:** Node.js `v26.13.1`, npm `11.20.0`, Git `2.56.0.windows.4`, `agy` CLI not installed in PATH (Antigravity Desktop installed at `C:\Users\Admin\AppData\Local\Programs\antigravity`), Python 3 not installed (`python.exe` / `python3.exe` resolve only to WindowsApps stubs).

---

## 1. Upstream Repository Reviews & Dispositions

| Item | Repository / Owner | Version / Tag | Exact Git Commit SHA | SPDX / Licence Evidence | Method & Workspace Location | Manifest File SHA-256 | Duplicate Status | Verification Result | Reason if Skipped / Conditional |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **UI/UX Pro Max (`ui-ux-pro-max`)** | `https://github.com/nextlevelbuilder/ui-ux-pro-max-skill` (`Next Level Builder`) | Repo `main` / npm `ui-ux-pro-max-cli@2.15.0` | `dc798091282c826f85948d65968ac75492e62b9d` | **MIT** (`LICENSE` copied into `.agents/skills/ui-ux-pro-max/LICENSE`; CLI `package.json` `license: "MIT"`) | Staged via `npx.cmd --yes ui-ux-pro-max-cli@2.15.0 init --ai antigravity --offline` in isolated staging folder, then copied core `ui-ux-pro-max/` + root `LICENSE` to `.agents/skills/ui-ux-pro-max/` (zero overwrite) | `SKILL.md`: `5905A2B470CA86077DAF03F3C13361B949A702AE9F98399515ABC55882CB9AA3`<br>`LICENSE`: `1B8BD455510CC1F6F9BD510FFE2EC372D1C51FE0E082DDFEE8B41825FB7AA055` | No conflict with existing skills | **INSTALLED (Core)** — SKILL.md + local CSV knowledge tables present; Python CLI scripts unrun until owner installs Python 3 | Bundled `ui-styling` sub-skill **SKIPPED** (declares `license: MIT` in `SKILL.md` while shipping `Apache-2.0` `LICENSE.txt`); sibling `claudekit` skills (`brand`, `slides`, `banner-design`, `design`, `design-system`) skipped to keep `.agents/skills/` strictly free, licence-clean, and minimal (`design` also references third-party paid image APIs). |
| **Superpowers** | `https://github.com/obra/superpowers` (`Jesse Vincent`) | `v7.1.0` (vs active global `v7.0.2`) | `522986dabe61efd8bee711a6ffe30df679cf6195` (tag object `c14dfd8a72ba3d699c471ed18d28d8a6ddc66bba`) | **MIT** (`LICENSE`, `.antigravity-plugin/plugin.json`) | Cloned into `.cache/phase22-vendor/superpowers-v7.1.0/` and inspected without mutating global config | `v7.1.0 plugin.json`: `A8644E3D5C1DDAD1877E3F01081AA94C6E454C03C01826A91F6283B2C41F08E4`<br>Active `v7.0.2 plugin.json`: `47FE1AE9311CDF7A1136E2D39D74194EE2BC06D4B9FE2FE8D8652A265CA4A57A` | Already active globally in Antigravity at `v7.0.2` (`C:\Users\Admin\.gemini\config\plugins\superpowers\`) | **INSPECTED & PRESERVED (`v7.0.2` active; `v7.1.0` staged)** | `agy` CLI is unavailable in PATH, so global `C:\Users\Admin\.gemini\config\plugins\superpowers` (`v7.0.2`) was not overwritten. Project repository-protection rules remain higher priority than Superpowers branch/worktree workflows. Owner can update `superpowers` from `v7.0.2` → `v7.1.0` in Antigravity Plugins Manager UI when ready. |
| **Vercel Agent Skills — `composition-patterns`** | `https://github.com/vercel-labs/agent-skills` (`vercel`) | `1.0.0` (`main`) | `18e8440f8e9eebe072fe1617bf19af957e942a97` | **MIT** (`SKILL.md` frontmatter `license: MIT` + `README.md` `## License`; documented in `UPSTREAM-LICENSE.md`) | Copied cleanly to `.agents/skills/vercel-composition-patterns/` | `SKILL.md`: `3C9058E503999AFBB75B930AC2CED45406E321EEC7E68827E6248FAC0E5862A9` | Zero duplicate with existing `.agents/skills/vercel-react-best-practices/` (`react-best-practices`) | **INSTALLED** | `web-design-guidelines`, `writing-guidelines`, and `vercel-optimize` **SKIPPED** (kept in `.cache/phase22-vendor/vercel-agent-skills/` as research references only) because their per-skill `SKILL.md` files omit `license:` metadata and there is no standalone repo `LICENSE` file (`web-design-guidelines` also bundles a snapshot of `vercel-labs/web-interface-guidelines` without a standalone licence notice; `vercel-optimize` requires deployed Vercel `signals.json`). |

---

## 2. Preserved Pre-Existing Workspace Skills & Plugins

| Customization | Path | Licence / Origin | Disposition |
| --- | --- | --- | --- |
| `frontend-design` | `.agents/skills/frontend-design/` | Apache-2.0 (`anthropics/skills`, commit `c82f95bc9d46711013adb11f692bcd915f559ce0`) | Preserved untouched |
| `frontend-code-review` | `.agents/skills/frontend-code-review/` | Preserved upstream notice | Preserved untouched |
| `vercel-react-best-practices` | `.agents/skills/vercel-react-best-practices/` | MIT (`README` + `SKILL.md` frontmatter, `vercel-labs/agent-skills` `18e8440f8e9eebe072fe1617bf19af957e942a97`) | Preserved untouched |
| `atelier-obsidian-design` | `.agents/skills/atelier-obsidian-design/` | First-party project skill | Preserved untouched |
| `atelier-media-rights-gate` | `.agents/skills/atelier-media-rights-gate/` | First-party project skill | Preserved untouched |
| Installed Global Antigravity Plugins | `C:\Users\Admin\.gemini\config\plugins\{context7,superpowers,vercel-plugin}` | MIT / plugin bundles | Preserved untouched (`superpowers` `7.0.2`) |

---

## 3. Newly Created Atelier Aurelia Agents (`.agents/agents/`)

1. `.agents/agents/luxury-jewellery-art-director.md` (`luxury-jewellery-art-director`)
2. `.agents/agents/jewellery-frontend-engineer.md` (`jewellery-frontend-engineer`)
3. `.agents/agents/media-rights-provenance-auditor.md` (`media-rights-provenance-auditor`)
4. `.agents/agents/jewellery-catalogue-integrity-auditor.md` (`jewellery-catalogue-integrity-auditor`)
5. `.agents/agents/visual-browser-qa-engineer.md` (`visual-browser-qa-engineer`)
6. `.agents/agents/nextjs-performance-engineer.md` (`nextjs-performance-engineer`)
7. `.agents/agents/release-readiness-auditor.md` (`release-readiness-auditor`)

All 7 agents restrict tool scopes cleanly by role and forbid `git reset`, `git clean`, `git stash`, branch switching, staging, committing, pushing, merging, deployment, and unauthorized file deletion.

---

## 4. Newly Created First-Party Skills (`.agents/skills/`)

1. `.agents/skills/atelier-aurelia-design-system/SKILL.md` (`atelier-aurelia-design-system`)
2. `.agents/skills/luxury-jewellery-art-direction/SKILL.md` (`luxury-jewellery-art-direction`)
3. `.agents/skills/jewellery-media-rights-screening/SKILL.md` (`jewellery-media-rights-screening`)
4. `.agents/skills/editorial-image-optimization/SKILL.md` (`editorial-image-optimization`)
5. `.agents/skills/nextjs-visual-browser-qa/SKILL.md` (`nextjs-visual-browser-qa`)
6. `.agents/skills/catalogue-data-integrity/SKILL.md` (`catalogue-data-integrity`)
7. `.agents/skills/phase-based-release-verification/SKILL.md` (`phase-based-release-verification`)

All `.agents/skills/*/SKILL.md` directories and `.agents/agents/*.md` definitions satisfy Antigravity YAML frontmatter requirements (`name`, `description`) without colliding with existing global or workspace customizations.
