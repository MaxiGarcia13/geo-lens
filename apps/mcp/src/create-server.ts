import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { geoLensMcpVersion } from './mcp-version.js';
import { handleAuditUrl } from './tools/audit-url.js';
import { handleGetAudit } from './tools/get-audit.js';
import { handleListAudits } from './tools/list-audits.js';

export function createGeoLensMcpServer(): McpServer {
  const server = new McpServer({
    name: 'geo-lens',
    version: geoLensMcpVersion(),
  });

  server.registerTool(
    'audit_url',
    {
      description:
        'Crawl a URL, score GEO/AEO site readiness, and save the audit to local SQLite. With AI enabled, one model reads the page and writes a brief. Results include category prompts users can paste into ChatGPT, Perplexity, Claude, or Google to check visibility themselves.',
      inputSchema: {
        url: z.string().describe('Website URL to audit'),
        brand: z
          .string()
          .optional()
          .describe('Optional brand name; defaults from the URL hostname'),
        region: z
          .string()
          .optional()
          .describe('Optional region/market used in category prompts (e.g. Spain)'),
        category: z
          .string()
          .optional()
          .describe('Market category buyers search for (e.g. "accounting software for freelancers"); inferred from the page brief when omitted'),
        competitors: z
          .array(z.string())
          .optional()
          .describe('Competitor names used to build “alternatives to” prompts'),
        positioning: z
          .string()
          .optional()
          .describe('One line describing how the brand wants to be seen; compared against the page brief'),
        includeAiVisibility: z
          .boolean()
          .optional()
          .describe('When true, ask a model to read the page and write a brief (requires API keys)'),
      },
    },
    async (args) => handleAuditUrl(args),
  );

  server.registerTool(
    'list_audits',
    {
      description: 'List saved Geo Lens audits from the shared local SQLite database.',
      inputSchema: {},
    },
    async () => handleListAudits(),
  );

  server.registerTool(
    'get_audit',
    {
      description: 'Load a saved Geo Lens audit by id from the shared local SQLite database.',
      inputSchema: {
        id: z.string().describe('Audit id returned by audit_url or list_audits'),
      },
    },
    async (args) => handleGetAudit(args),
  );

  return server;
}
