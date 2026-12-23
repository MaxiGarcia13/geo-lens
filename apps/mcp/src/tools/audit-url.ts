import { runAudit } from '@geo-lens/analysis';
import { getAuditDb } from '../audit-db.js';
import { loadLlmCredentials } from '../credentials.js';
import { toolError, toolJson } from '../format.js';

export interface AuditUrlArgs {
  url: string;
  brand?: string;
  region?: string;
  category?: string;
  competitors?: string[];
  positioning?: string;
  includeAiVisibility?: boolean;
}

export async function handleAuditUrl(args: AuditUrlArgs) {
  try {
    const includeAiVisibility = args.includeAiVisibility ?? false;
    const result = await runAudit(
      {
        url: args.url,
        brand: args.brand,
        includeAiVisibility,
        region: args.region,
        category: args.category,
        competitors: args.competitors,
        positioning: args.positioning,
      },
      {
        llmCredentials: includeAiVisibility
          ? loadLlmCredentials()
          : undefined,
      },
    );

    const db = await getAuditDb();
    const saved = await db.saveAudit(result);
    return toolJson(saved);
  } catch (error) {
    return toolError(errorMessage(error));
  }
}

function errorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  return 'Audit failed';
}
