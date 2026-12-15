import { getAuditDb } from '../audit-db.js';
import { toolError, toolJson } from '../format.js';

export async function handleListAudits() {
  try {
    const db = await getAuditDb();
    const items = await db.listAudits();
    return toolJson(items);
  } catch (error) {
    return toolError(error instanceof Error
      ? error.message
      : 'Failed to list audits');
  }
}
