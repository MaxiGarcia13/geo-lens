import type { AuditorMessages } from '@geo-lens/auditor';
import type { AuditError } from './classify-audit-error.js';
import { localizeAuditError as localizeSharedAuditError } from '@geo-lens/auditor';

export function localizeAuditError(
  error: AuditError,
  messages: AuditorMessages,
  saveFailedLabel: string,
): string {
  if (error.code === 'save-failed') {
    return saveFailedLabel;
  }

  return localizeSharedAuditError(
    {
      code: error.code,
      status: error.status,
    },
    messages,
  );
}
