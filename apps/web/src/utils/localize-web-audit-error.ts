import type { AuditorMessages } from '@geo-lens/auditor';
import type { WebAuditError } from '#/utils/classify-web-audit-error.js';
import { formatMessage, localizeAuditError } from '@geo-lens/auditor';

export function localizeWebAuditError(
  error: WebAuditError,
  messages: AuditorMessages,
  blockedUrlLabel: string,
): string {
  if (error.code === 'blocked-url') {
    return formatMessage(blockedUrlLabel);
  }

  return localizeAuditError(
    {
      code: error.code,
      status: error.status,
    },
    messages,
  );
}
