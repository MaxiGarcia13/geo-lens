# AGENTS.md

Guidance for coding agents working on this repo.

Humans: product narrative and setup live in [README.md](README.md). Visual tokens (when present): [packages/ui/DESIGN.md](packages/ui/DESIGN.md).

## Purpose (MVP)

- Local-first **GEO/AEO** audits: site readiness for AI citation, an optional page brief, and prompts the user checks in consumer AI apps
- Product surfaces on one core: **Tauri desktop** (`apps/desktop`) and **stdio MCP** (`apps/mcp` / `geo-lens-mcp`)
- **Next.js website** (`apps/web`) — bilingual landing plus a site-readiness auditor; desktop downloads come from the latest GitHub release
- Non-technical UX: hero score, plain-English gaps, action plan — not crawl dumps
- Persistence: **one shared SQLite** in the OS app data directory (desktop and MCP resolve the same path). Web auditor history is **localStorage** in the browser
- No cloud sync, accounts, or remote MCP host in MVP. The web auditor uses a same-origin Next.js route that calls `runAudit()` on the server

Classic SEO suite (on-page, CWV, backlinks) is **post-MVP**; do not expand MVP scope into that unless asked.

## Monorepo layout

| Path                | Role                                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------ |
| `apps/web`          | Next.js landing + site-readiness auditor; `en` / `es`; localStorage history; desktop release downloads |
| `apps/desktop`      | Screens, app shell, i18n; Vite + Tauri 2; secure keys; bundles MCP binary; Copy MCP config             |
| `apps/mcp`          | Stdio MCP: `audit_url`, `list_audits`, `get_audit`                                                     |
| `packages/shared`   | Types (`AuditInput`, `AuditResult`, `Finding`, …), dimension ids                                       |
| `packages/analysis` | Crawl, deterministic scorer, LLM probes, `runAudit()`                                                  |
| `packages/db`       | SQLite schema, migrations, save/list/get — no secrets                                                  |
| `packages/ui`       | Design system: tokens, fonts, small primitives (shadcn + Editorial); no screens or i18n                |
| `packages/auditor`  | Shared auditor views, helpers, and `en` / `es` product copy for desktop and web                        |
| `packages/report`   | HTML/PDF export from `AuditResult`                                                                     |

Package manager: **pnpm** (`packageManager` in root `package.json`). Workspace: `apps/*`, `packages/*`.

## Commands (from repo root)

```bash
pnpm install
pnpm typecheck    # tsc --noEmit in each workspace package
pnpm lint         # eslint .
pnpm lint:fix    # eslint --fix .
pnpm build        # turbo run build
pnpm clean        # package cleans + root artifacts
pnpm phoenix      # clean + reinstall
```

## Hard invariants

- **Language:** code, docs, MCP tool names/descriptions, and logs in **English**. Shared auditor copy (`en` | `es`) lives in `packages/auditor`. App-only catalogs stay in `apps/desktop` (settings, MCP, export, brief) and `apps/web` (landing plus web-only auditor strings).
- **`packages/ui`** is the design system only (primitives + styles). Shared auditor screens live in `packages/auditor`. App shells, landing pages, and app-only i18n stay in the apps. `ui` never imports crawl/scorer internals.
- **`packages/analysis`** owns fetch, rubric, probes, and orchestration; apps call it, they do not reimplement scoring.
- **`packages/db`** stores audit data only. API keys stay in OS secure storage (desktop Settings); never in SQLite, the repo, or client-visible config files.
- Desktop and MCP share `analysis` + `db` and the **same SQLite file** — do not fork business logic or data paths per surface.
- The web auditor calls `packages/analysis` from a Next.js server route. Browser screens must not crawl third-party URLs. Do not point web history at the desktop SQLite file.
- Prefer extending types in `packages/shared` before duplicating shapes across packages.
- UI follows **Geo Lens Editorial** (Stitch): themed shadcn + Lucide + self-hosted Manrope / Work Sans / Roboto Mono — not default shadcn chrome.
- Keep modules small; kebab-case files; PascalCase types; camelCase functions.

## Where to put new work

| Change                                               | Put it in                  |
| ---------------------------------------------------- | -------------------------- |
| Types, dimension ids                                 | `packages/shared`          |
| Shared auditor copy (`en` \| `es`)                   | `packages/auditor`         |
| App-only UI strings / i18n                           | `apps/desktop`, `apps/web` |
| Crawl, scoring, LLM probes                           | `packages/analysis`        |
| Persistence / queries                                | `packages/db`              |
| Design tokens, primitives, shared score/gap chrome   | `packages/ui`              |
| Shared auditor views and helpers                     | `packages/auditor`         |
| Screens, app shell, navigation                       | `apps/desktop`             |
| Landing, web wrappers, website i18n, audit API       | `apps/web`                 |
| PDF/HTML export                                      | `packages/report`          |
| Tauri commands, secure storage, installer/MCP bundle | `apps/desktop`             |
| MCP tool handlers                                    | `apps/mcp`                 |
| Unit / integration tests                             | `<package>/tests/`         |

## Testing

- Put tests in a **`tests/`** folder inside each package or app (e.g. `packages/analysis/tests/`, `packages/shared/tests/`) — not co-located next to source files.
- Prefer unit tests for scorers and pure helpers in `packages/analysis` / `packages/shared`.
- Skip pixel-perfect UI tests unless behavior is non-trivial.

Do not commit secrets. Do not commit unless the user asks. Keep [README.md](README.md) accurate when scripts or package boundaries change.
