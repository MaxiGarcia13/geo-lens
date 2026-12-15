import { getAuditDb } from '../audit-db.js';
import { toolError, toolJson } from '../format.js';

export interface GetAuditArgs {
  id: string;
}

export async function handleGetAudit(args: GetAuditArgs) {
  try {
    const db = await getAuditDb();
    const audit = await db.getAudit(args.id);
    if (!audit) {
      return toolError(`No audit found for id ${args.id}`);
    }
    return toolJson(audit);
  } catch (error) {
    return toolError(error instanceof Error
      ? error.message
      : 'Failed to load audit');
  }
}
