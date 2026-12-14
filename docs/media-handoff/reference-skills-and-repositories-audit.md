# Reference skills and repositories audit

Reviewed 13 December 2026. No skills were installed and no repository code was copied.

## Installed project-local skills

| Skill | State | Use in this task |
|---|---|---|
| `frontend-design` | Present at `.agents/skills/frontend-design`; local skill and licence files retained | Existing Obsidian Maison choices remain the design constraint; this task does not introduce a visual redesign |
| `frontend-code-review` | Present at `.agents/skills/frontend-code-review`, pinned to `033d1c5d8bccc311fc3c4362690a482016651b96` | Applied as review guidance for traceable image paths, empty states, accessibility, and conservative scope |
| `vercel-react-best-practices` | Present at `.agents/skills/vercel-react-best-practices` | Existing performance guidance used; no new image component code was introduced in this close-out |
| `web-design-guidelines` | Not installed | Audited upstream but not installed because the current work adds an audit/validator and does not change UI components |
| `composition-patterns` | Not installed | Audited upstream but not installed; no component refactor was required |

## Repositories and docs checked

- `vercel-labs/agent-skills`: upstream documents `web-design-guidelines` and `composition-patterns`; no code or skill was installed. Their official use and install instructions are at <https://github.com/vercel-labs/agent-skills>.
- `vercel-labs/skills`: official skill discovery/installation CLI; no CLI execution or install was needed. <https://github.com/vercel-labs/skills>
- `vercel/next.js`: existing project uses Next.js 16.4.6. Existing local `next/image` guidance is the preferred image delivery route; no config was changed. <https://nextjs.org/docs/app/api-reference/components/image>
- `lovell/sharp`: already installed as an existing project dependency and used by the existing local optimization script; no dependency was added. <https://github.com/lovell/sharp>
- `dequelabs/axe-core`: no browser accessibility scan was run in this task; no package was added. <https://github.com/dequelabs/axe-core>

No third-party skill code, scripts, or dependencies were installed. Existing project skills were preserved.
