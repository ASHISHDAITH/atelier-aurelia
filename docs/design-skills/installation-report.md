# Design skill installation report

**Date:** 2026-12-11  
**Repository:** `C:\jwellery\atelier-aurelia`  
**Branch and starting HEAD:** `feat/phase-4c-private-selection` / `0e8636159dd24e4b73ff32e73db4557116d5c78f`

## Installed: Frontend Design

- **Source:** [anthropics/skills — frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design)
- **Path:** `.agents/skills/frontend-design`
- **Install command:** `npx.cmd --yes skills add https://github.com/anthropics/skills/tree/main/skills/frontend-design --agent codex --copy --yes`
- **License:** Apache License 2.0; the source `LICENSE.txt` is retained with the skill.
- **Installer mode:** copy; the installer reported 0 alerts and Low Risk.
- **Installed file SHA-256:** `SKILL.md` `B8009AE690DFA69EDC7F08BB8715F32DB8817112CFA4388741DBAF876C237DF8`; `LICENSE.txt` `EB3D7B5485466ACBD81F2B496F595AB637D2792E268206B27D99E793BDB67549`.
- **Upstream pin:** `skills-lock.json` records source `anthropics/skills`, ref `main`, commit `c82f95bc9d46711013adb11f692bcd915f559ce0`, and installer computed hash `83485963700bcf11d5bf78118facb301676b69d918fee2e45a95e7f1a2840f6c`.
- **Runtime:** no Python or application package dependency is required.
- **Validation:** reviewed the installed `SKILL.md` and license file; confirmed both are in the requested project-local directory.

## Not installed: UI/UX Pro Max

- **Source/license:** [NextLevelBuilder UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), MIT license.
- **Documented requirement:** its README says Python 3.x is required by the search script and explicitly says agents must not install Python automatically.
- **Runtime check:** `py -3 --version` failed because the Python launcher is unavailable. `python.exe` and `python3.exe` resolve only to WindowsApps aliases; no actual installation was found.
- **Preview attempt:** `npx.cmd --yes ui-ux-pro-max-cli init --ai codex --dry-run` failed with `unknown option '--dry-run'`. Published CLI version 2.15.0 `init --help` also has no `--dry-run`, despite the current repository README documenting it.
- **Disposition:** stopped without installing or copying the skill manually. `.agents/skills/ui-ux-pro-max` does not exist. No Python was installed. Revisit only when the official CLI provides a supported preview or the user chooses a different supported path.

## Session activation

Project-local skills are available after restarting Codex or opening a fresh session in this project. The current design work used the installed Frontend Design guidance and repository design documentation only; it did not use UI/UX Pro Max.
