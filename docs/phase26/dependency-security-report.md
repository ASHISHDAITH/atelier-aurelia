# Phase 26 — Dependency & Supply-Chain Security Report

**Audit Date:** `2026-12-14`**Manifests Inspected:** `package.json`, `package-lock.json`, `.agents/`, `skills-lock.json`

---

## 1. Installed Direct Dependencies (`npm.cmd ls --depth=0`)

| Package | Version | Classification | Notes |
| --- | --- | --- | --- |
| `next` | `16.4.6` | Runtime dependency | Current tested framework build (`App Router`, `Turbopack`). |
| `react` | `19.3.1` | Runtime dependency | Paired React runtime. |
| `react-dom` | `19.3.1` | Runtime dependency | Paired DOM renderer. |
| `@tailwindcss/turbopack` | `4.3.5` | Dev dependency | CSS bundling. |
| `tailwindcss` | `4.3.5` | Dev dependency | Styling framework. |
| `typescript` | `6.0.3` | Dev dependency | Static type checking (`tsc --noEmit`). |
| `eslint` | `9.39.5` | Dev dependency | Note: upstream npm emits deprecation notice `eslint@9.39.5`; preserved per Phase 26 rule against unapproved major upgrades. |
| `eslint-config-next` | `16.4.6` | Dev dependency | Matched to `next@16.4.6`. |
| `@types/node`, `@types/react`, `@types/react-dom` | `20.19.43`, `19.3.0`, `19.3.0` | Dev dependencies | Type definitions. |

---

## 2. Vulnerability Audit Results

- **`npm.cmd audit --omit=dev` (Production Runtime):** **`found 0 vulnerabilities`** (exit `0` — Critical: `0`, High: `0`, Moderate: `0`, Low: `0`, Informational: `0`).
- **`npm.cmd audit` (Full Dev + Runtime Tree):** **`found 0 vulnerabilities`** (exit `0` — Critical: `0`, High: `0`, Moderate: `0`, Low: `0`, Informational: `0`).
- **Workspace Agent & Skill Ecosystem:** `skills-lock.json` (`version: 2`) records reviewed MIT/local skills under `.agents/` with upstream licence attributions preserved (`Phase 22`).
- **Lockfile Policy:** `package-lock.json` left intact; zero `npm audit fix` or unverified major upgrades applied.
