import type { AuditMessages } from '#/i18n/types.js';
import type { WebAuditError } from '#/utils/classify-web-audit-error.js';
import { formatMessage } from '#/utils/format-message.js';

export function localizeWebAuditError(
  error: WebAuditError,
  messages: AuditMessages,
): string {
  const template = messages.errors[error.code] ?? messages.errors.generic;
  return formatMessage(template, { status: error.status ?? '' });
}
