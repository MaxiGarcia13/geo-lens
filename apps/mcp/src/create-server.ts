import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { handleAuditUrl } from './tools/audit-url.js';
import { handleGetAudit } from './tools/get-audit.js';
import { handleListAudits } from './tools/list-audits.js';
import { handleProbeBrand } from './tools/probe-brand.js';

export function createGeoLensMcpServer(): McpServer {
  const server = new McpServer({
    name: 'geo-lens',
    version: '0.0.0',
  });

  server.registerTool(
    'audit_url',
    {
      description:
        'Crawl a URL, score GEO/AEO site readiness, optionally probe AI visibility, and save the audit to local SQLite.',
      inputSchema: {
        url: z.string().describe('Website URL to audit'),
        brand: z
          .string()
          .optional()
          .describe('Optional brand name; defaults from the URL hostname'),
        region: z
          .string()
          .optional()
          .describe('Optional region/market to disambiguate the brand in AI probes (e.g. Spain)'),
        includeAiVisibility: z
          .boolean()
          .optional()
          .describe('When true, probe AI models for brand mention/citation (requires API keys)'),
      },
    },
    async (args) => handleAuditUrl(args),
  );

  server.registerTool(
    'probe_brand',
    {
      description:
        'Probe AI models for brand mention and domain citation without running a full site crawl.',
      inputSchema: {
        brand: z.string().describe('Brand name to probe'),
        url: z.string().describe('Official brand website URL (used to score citations, not shown in prompts)'),
        region: z
          .string()
          .optional()
          .describe('Optional region/market to disambiguate the brand (e.g. Spain)'),
      },
    },
    async (args) => handleProbeBrand(args),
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
