# Installation decisions

Snapshot: 2026-12-11. This records decisions from the GitHub discovery review. No repository was imported as an application, no upstream script was executed, and no third-party service or image endpoint was called.

## Decision summary

- **Installed in this task:** DNM03/frontend-code-review at pinned commit 033d1c5d8bccc311fc3c4362690a482016651b96, through the current official gh skill install command for Codex project scope. The MIT license was retained in the installed folder because the CLI copy did not include the repository-root license.
- **Kept unchanged:** existing project-local frontend-design from anthropics/skills, commit c82f95bc9d46711013adb11f692bcd915f559ce0. Existing lock entry and installed files were preserved.
- **Not installed:** no direct jewellery-specific skill. The candidates reviewed either had no repository license, were specific to a third-party marketplace, or required an external image/model gateway and credential.
- **Not installed:** UI/UX Pro Max. Python was unavailable and the published CLI rejected the documented dry-run argument in the attempted safe preview; no fallback installation was attempted.
- **Reference only:** vercel-labs/agent-skills has no repo-level license identified; openai/skills is deprecated and individual skills need separate license review; VoltAgent/awesome-design-md is a resource collection rather than an installable skill.
- **Rejected for fit:** Nutlope/hallmark is app-oriented and overlaps existing design guidance; n-shadloo/frontend-production-engineer is oversized and stack-specific.

## Installation scope and evidence

The install command used project scope and Codex agent target. It did not modify package manifests or lockfiles. DNM03's selected skill has no package dependencies, runnable scripts, API key, or outbound endpoint requirement in the reviewed instructions and support files. The root MIT license was copied verbatim into .agents/skills/frontend-code-review/LICENSE.

No Codex persistent custom-agent file format was inferred. The 15 specialist role documents under docs/agents/roles are human-readable role blueprints only. Project role files do not automatically create active Codex agents.

## Deferred candidates

The exact per-repository reasons are in ../research/jewellery-github-top-50.csv. Revisit only with renewed license, source, dependency, endpoint, and rights review. A permissive code license is not clearance for embedded photos, brand marks, product claims, people, or third-party datasets.

