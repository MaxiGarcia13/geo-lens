# Geo Lens

Desktop app, web auditor, MCP server, and marketing website for GEO/AEO readiness and AI search visibility — clear scores, visual gaps, local history.

Geo Lens helps marketing and SEO leads see how ready a site is to be cited by AI search (ChatGPT, Perplexity, Gemini, and more), and whether the brand shows up in AI answers — without crawl dumps or developer jargon.

## What it solves

AI assistants increasingly answer questions instead of sending traffic to your site. Teams need to know:

1. **Site readiness** — Can AI bots read and cite your pages? (`robots`, schema, `llms.txt`, clear content)
2. **Page understanding** — How does a model read your page? Whether buyers find you in ChatGPT or Perplexity is something you check yourself, with prompts Geo Lens prepares.

Geo Lens turns that into a **0–100 score**, plain-English gaps, and an action plan. Desktop and MCP history stay on your machine (SQLite). The web auditor keeps history in the browser. The same engine powers a local MCP server for Cursor and other agents.

## How it works

```mermaid
flowchart TB
  subgraph surfaces [Surfaces]
    web[Website landing + auditor]
    desktop[Desktop app Tauri]
    mcp[geo-lens-mcp stdio]
  end
  subgraph core [Shared core]
    analysis[packages/analysis]
    db[packages/db SQLite]
  end
  web --> analysis
  desktop --> analysis
  mcp --> analysis
  desktop --> db
  mcp --> db
  analysis -->|"crawl + score"| onpage[Site readiness]
  analysis -->|"optional page brief"| brief[How AI reads the page]
  onpage --> result[AuditResult]
  brief --> result
  result --> db
  result --> ui[Visual report / export]
```

1. Enter a **brand** and **URL**. Optionally turn on the page brief if API keys are configured.
2. Analysis crawls on-page signals and scores readiness with a deterministic rubric.
3. If API keys are configured (OpenAI, Anthropic, Gemini, Grok, Groq, OpenRouter) and the page brief is on, one model reads the crawled page text — not its training memory — and reports what the business is, who it serves, which buyer questions the page answers, and what is missing. Missing facts become gaps.
4. Results show a hero score (site readiness), top gaps, the page brief, and an action plan.
5. **Try it yourself** — if the page brief inferred a category, the result lists category prompts that never name the brand, with copy buttons and links to ChatGPT, Perplexity, Claude, and Google AI Mode. Those apps search the web, so you see what a buyer would see. Geo Lens does not ask models these questions itself: an API answer depends on training data and on whether that call can search the web.
6. Desktop and MCP runs are saved to a **shared local SQLite** file. The web auditor saves the same readiness result in **browser localStorage**.

## Surfaces

| Surface                          | Who                         | What                                                                                                    |
| -------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------- |
| **Website** (`apps/web`)         | Anyone discovering Geo Lens | Bilingual landing plus a site-readiness auditor with score, gaps, action plan, and localStorage history |
| **Desktop app** (`apps/desktop`) | Marketing / SEO / founders  | Visual audits, history, settings, export                                                                |
| **MCP server** (`apps/mcp`)      | Agents in Cursor / Claude   | Same audits via tools (`audit_url`, `list_audits`, `get_audit`)                                         |

`audit_url` accepts optional `category`, `competitors`, and `positioning`. The saved result includes `shareablePrompts` for a person to check in a consumer AI app.

Install the desktop app and you also get **`geo-lens-mcp`**. Cursor launches it over **stdio** — the UI does not need to be open. Both surfaces share one analysis core and one SQLite data directory.

## Monorepo map

| Path                | Role                                                                                                      |
| ------------------- | --------------------------------------------------------------------------------------------------------- |
| `apps/web`          | Next.js landing and site-readiness auditor (`en` / `es`); desktop downloads for macOS, Windows, and Linux |
| `apps/desktop`      | Screens, shell, i18n; Tauri 2; secure API keys; bundles MCP binary                                        |
| `apps/mcp`          | Local stdio MCP server (`geo-lens-mcp`)                                                                   |
| `packages/shared`   | Shared types + dimension ids                                                                              |
| `packages/analysis` | Crawl, scorer, LLM probes, `runAudit()`                                                                   |
| `packages/db`       | SQLite schema and save/list/get (no secrets)                                                              |
| `packages/ui`       | Design system (shadcn + Geo Lens Editorial theme)                                                         |
| `packages/auditor`  | Shared desktop/web auditor views, helpers, and product copy                                               |
| `packages/report`   | HTML / PDF export from `AuditResult`                                                                      |

Package manager: **pnpm**. UI design source: Stitch _Geo Lens Editorial_ (tokens land in `packages/ui/DESIGN.md` as the UI is built).

## Getting started

### Prerequisites

- Node.js **≥ 26**
- **pnpm** `12.29.0` (see `packageManager` in root `package.json`)
- **Rust** toolchain for the desktop shell ([Tauri prerequisites](https://tauri.app/start/prerequisites/))

### Install and check the monorepo

```bash
pnpm install
pnpm typecheck
pnpm lint
```

Useful scripts:

```bash
pnpm build        # turbo build across packages
pnpm typecheck    # tsc --noEmit in each workspace package
pnpm lint         # eslint .
pnpm lint:fix    # eslint --fix .
pnpm test         # turbo test across packages
pnpm clean        # clean packages + root artifacts
pnpm phoenix      # clean + reinstall
```

CI on pull requests runs lint, typecheck, and tests. Pushes to `main` bump a lockstep product version from conventional commits (`feat` → minor, `fix`/`refactor` → patch, breaking → major), tag `vX.Y.Z`, build unsigned desktop installers, and publish a GitHub release. If the latest tag is missing a complete GitHub release, the next `main` push republishes that tag before opening a new version. The first release from `0.0.0` is `v0.1.0`.

### Website

```bash
pnpm dev:web           # Next.js site at http://localhost:3000
```

`/` redirects to `/en`. Spanish is at `/es`. The landing explains Geo Lens. Primary CTAs open the web auditor at `/en/audit` or `/es/audit`. Desktop download buttons use the latest GitHub release assets for macOS, Windows, and Linux, and fall back to the releases page when no installer is published yet.

The web auditor runs **site readiness** only (brand + URL, score, gaps, action plan). Crawl and scoring happen on the Next.js server via `runAudit()`; the browser never fetches the target site. History is stored in this browser’s localStorage, not in the desktop SQLite file. Page brief, try-it-yourself, settings, export, and MCP stay on the desktop app.

### Desktop app

```bash
pnpm dev:desktop           # Vite UI only (includes a local crawl proxy for CORS)
pnpm dev:desktop:tauri     # Tauri window (needs Rust; uses plugin-http, no CORS)
```

Or via the package scripts: `pnpm --filter @geo-lens/desktop dev` / `dev:tauri`.

`tauri build` bundles a self-contained `geo-lens-mcp` sidecar into the installer. Release assets use stable names:

- `Geo-Lens-darwin-arm64.dmg`
- `Geo-Lens-windows-x64-Setup.exe`
- `Geo-Lens-linux-amd64.AppImage`
- `Geo-Lens-linux-amd64.deb`

Successful audits save to the shared local SQLite history. API keys in Settings use OS secure storage (Keychain / credential store); MCP reads the same keyring entries, or `GEO_LENS_OPENAI_API_KEY` / `GEO_LENS_ANTHROPIC_API_KEY` / `GEO_LENS_GEMINI_API_KEY` / `GEO_LENS_GROK_API_KEY` / `GEO_LENS_GROQ_API_KEY` / `GEO_LENS_OPENROUTER_API_KEY`.

### Local MCP (dev)

```bash
pnpm --filter @geo-lens/mcp start
```

In the desktop app, open **Guide → Set up local MCP → Copy MCP config** to put a Cursor `mcp.json` snippet on the clipboard. During development the snippet uses Node:

```json
{
  "mcpServers": {
    "geo-lens": {
      "command": "node",
      "args": ["/absolute/path/to/geo-lens/apps/mcp/bin/geo-lens-mcp.mjs"]
    }
  }
}
```

After installing the desktop app, Copy MCP config points at the bundled `geo-lens-mcp` binary next to the app executable (`geo-lens-mcp.exe` on Windows).
