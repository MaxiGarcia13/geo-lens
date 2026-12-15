# Geo Lens

Desktop app and MCP server to audit GEO/AEO readiness and AI search visibility — clear scores, visual gaps, local history.

Geo Lens helps marketing and SEO leads see how ready a site is to be cited by AI search (ChatGPT, Perplexity, Gemini, and more), and whether the brand shows up in AI answers — without crawl dumps or developer jargon.

## What it solves

AI assistants increasingly answer questions instead of sending traffic to your site. Teams need to know:

1. **Site readiness** — Can AI bots read and cite your pages? (`robots`, schema, `llms.txt`, clear content)
2. **AI visibility** — Do models mention or cite your brand for real prompts?

Geo Lens turns that into a **0–100 score**, plain-English gaps, and an action plan. History stays on your machine (SQLite). The same engine powers a local MCP server for Cursor and other agents.

## How it works

```mermaid
flowchart TB
  subgraph surfaces [Surfaces]
    desktop[Desktop app Tauri]
    mcp[geo-lens-mcp stdio]
  end
  subgraph core [Shared core]
    analysis[packages/analysis]
    db[packages/db SQLite]
  end
  desktop --> analysis
  mcp --> analysis
  desktop --> db
  mcp --> db
  analysis -->|"crawl + score"| onpage[Site readiness]
  analysis -->|"optional LLM probes"| visibility[AI visibility]
  onpage --> result[AuditResult]
  visibility --> result
  result --> db
  result --> ui[Visual report / export]
```

1. Enter a **brand** and **URL**.
2. Analysis crawls on-page signals and scores readiness with a deterministic rubric.
3. If API keys are configured, it probes the providers you configured (OpenAI, Anthropic, Gemini, Grok, Groq, OpenRouter) for mention/citation.
4. Results show a hero score, dimension bars, top gaps, and an action plan.
5. Runs are saved to a **shared local SQLite** file used by both the desktop app and MCP.

## Two surfaces

| Surface                          | Who                        | What                                                                           |
| -------------------------------- | -------------------------- | ------------------------------------------------------------------------------ |
| **Desktop app** (`apps/desktop`) | Marketing / SEO / founders | Visual audits, history, settings, export                                       |
| **MCP server** (`apps/mcp`)      | Agents in Cursor / Claude  | Same audits via tools (`audit_url`, `probe_brand`, `list_audits`, `get_audit`) |

Install the desktop app and you also get **`geo-lens-mcp`**. Cursor launches it over **stdio** — the UI does not need to be open. Both surfaces share one analysis core and one SQLite data directory.

## Monorepo map

| Path                | Role                                                               |
| ------------------- | ------------------------------------------------------------------ |
| `apps/desktop`      | Screens, shell, i18n; Tauri 2; secure API keys; bundles MCP binary |
| `apps/mcp`          | Local stdio MCP server (`geo-lens-mcp`)                            |
| `packages/shared`   | Shared types + dimension ids                                       |
| `packages/analysis` | Crawl, scorer, LLM probes, `runAudit()`                            |
| `packages/db`       | SQLite schema and save/list/get (no secrets)                       |
| `packages/ui`       | Design system (shadcn + Geo Lens Editorial theme)                  |
| `packages/report`   | HTML / PDF export from `AuditResult`                               |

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
pnpm clean        # clean packages + root artifacts
pnpm phoenix      # clean + reinstall
```

### Desktop app

```bash
pnpm dev:desktop           # Vite UI only (includes a local crawl proxy for CORS)
pnpm dev:desktop:tauri     # Tauri window (needs Rust; uses plugin-http, no CORS)
```

Or via the package scripts: `pnpm --filter @geo-lens/desktop dev` / `dev:tauri`.

Successful audits save to the shared local SQLite history. API keys in Settings use OS secure storage (Keychain / credential store); MCP reads the same keyring entries, or `GEO_LENS_OPENAI_API_KEY` / `GEO_LENS_ANTHROPIC_API_KEY` / `GEO_LENS_GEMINI_API_KEY` / `GEO_LENS_GROK_API_KEY` / `GEO_LENS_GROQ_API_KEY` / `GEO_LENS_OPENROUTER_API_KEY`.

### Local MCP (dev)

```bash
pnpm --filter @geo-lens/mcp start
```

In the desktop app, open **Settings → Copy MCP config** to put a Cursor `mcp.json` snippet on the clipboard. Equivalent hand-written config:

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

When the desktop installer ships a bundled `geo-lens-mcp` binary, Settings will point at that path instead.

## License

Private / unpublished unless stated otherwise.
