import type { AuditorMessages } from '#/copy/types.js';
import type { FetchAuditError } from '#/utils/classify-fetch-audit-error.js';
import { formatMessage } from '#/utils/format-message.js';

export function localizeAuditError(
  error: FetchAuditError,
  messages: AuditorMessages,
): string {
  if (error.code === 'invalid-url') {
    return messages.errors.invalidUrl;
  }
  if (error.code === 'unreachable') {
    return messages.errors.unreachable;
  }
  if (error.code === 'timeout') {
    return messages.errors.timeout;
  }
  if (error.code === 'http') {
    return formatMessage(messages.errors.http, { status: error.status ?? '' });
  }
  if (error.code === 'not-html') {
    return messages.errors.notHtml;
  }
  return messages.errors.generic;
}
