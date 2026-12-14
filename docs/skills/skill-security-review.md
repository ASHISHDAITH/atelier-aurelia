# Skill security and provenance review

Review date: 2026-12-11. The review covered candidate source identity/revision, visible license evidence, skill entrypoints/instructions, support references/examples, package/dependency manifests, script-like paths, network endpoints, and credential requirements. It is a static review, not a sandboxed execution or formal security audit.

## Installed this task: DNM03/frontend-code-review

- Source: https://github.com/DNM03/frontend-code-review
- Pinned commit: 033d1c5d8bccc311fc3c4362690a482016651b96; skill tree revision recorded in SKILL.md metadata.
- License: MIT; exact repository-root license copied into .agents/skills/frontend-code-review/LICENSE after the official CLI copy omitted it.
- Contents reviewed: SKILL.md plus referenced review guidance and examples; repo tree contained 84 paths, including 11 references and 2 examples.
- Runtime surface: no package manifest or install requirement; no API keys or service endpoint required; no scripts run. It is advisory review guidance, not executable app code.
- Decision: install as a project-local Codex skill, pinned to the reviewed commit. Treat its instructions as untrusted third-party content and use normal project review judgment.

## Existing project skill: frontend-design

Preserved at its pre-existing pin and path. Its source, lock entry and license were not changed by this task. It was not reinstalled or updated.

## Rejected or deferred candidates

- nextlevelbuilder/ui-ux-pro-max-skill: MIT, but Python is unavailable in this environment; its CLI rejected the proposed dry-run argument, with a large script footprint. No manual install was attempted.
- aini aiwo2006-cloud/jewelry-catalog-skill and AI-Hub-Admin/Craftsman-Agent: external OneKey image/model gateway and credential requirements. No image or project data was sent.
- yonghengxingtong1/etsy-jewelry-gemini-prompt: marketplace/model-specific prompt reference, not a general-purpose Codex skill.
- openai/skills: repository-level license was not established for this selection; repository is deprecated and directs users to a successor. Require per-skill license review.
- vercel-labs/agent-skills: no repository-wide license evidence; inspect a particular skill and its license before adoption.
- Nutlope/hallmark: MIT, but app-oriented footprint overlaps the existing design skill and includes usage constraints that make it a poor fit here.
- n-shadloo/frontend-production-engineer: MIT, but unusually large and tied to a different stack; not installed.
- VoltAgent/awesome-design-md: MIT resource collection, not an installable skill.
- Jewellery app/3D/data candidates with missing licenses, unrelated stack obligations, unsafe execution surface, public-sheet integrations, or marketplace-specific assumptions remain reference-only. Exact per-repository decision is recorded in ../research/jewellery-github-top-50.csv.

## Boundaries

No code from the 50 candidate repositories was imported. No scripts were executed. No package was installed. No GitHub credentials were changed. Network access was limited to read-only public metadata/content retrieval and the authorized official skill CLI install. This does not clear third-party trademarks, embedded media, model/person likeness, product data or commercial usage rights. All 30 application media-rights entries remain UNKNOWN.

