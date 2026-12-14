# Phase 18D skills and connectors

## Project skills

- Existing `.agents/skills/frontend-design` preserved.
- Existing `.agents/skills/frontend-code-review` preserved.
- Vercel React Best Practices was not installed in the project lock before this phase. The pinned upstream source declares MIT in its `SKILL.md` and repository README. The project now has `SKILL.md`, the compiled `REFERENCE.md`, source `metadata.json`, and `UPSTREAM-LICENSE.md` under `.agents/skills/vercel-react-best-practices/`.
- Exact source: `vercel-labs/agent-skills`, commit `18e8440f8e9eebe072fe1617bf19af957e942a97`, skill path `skills/react-best-practices`. Files were fetched from this exact ref. Upstream README contains the MIT declaration; upstream has no separate license file at that ref.
- `skills-lock.json` records the installed pinned skill. The two prior skills and their source history were not replaced.

## Connectors and generation

No Stock license operation, Adobe download, Firefly generation, Higgsfield job, Runway job, or paid generation was submitted. Seven Adobe Stock IDs stay HOLD until the owner provides billing and licence evidence. No account-specific billing state is claimed.

The app already includes Playwright/Axe nowhere in `package.json`; no new dependency was added. Available project checks are ESLint, TypeScript, Node test suite, production build and security smoke. This phase uses those existing checks.
