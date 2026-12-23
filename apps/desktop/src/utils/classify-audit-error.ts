import { FetchHtmlError } from '@geo-lens/analysis';

export type AuditErrorCode
  = | 'invalid-url'
    | 'unreachable'
    | 'timeout'
    | 'http'
    | 'not-html'
    | 'save-failed'
    | 'generic';

export interface AuditError {
  code: AuditErrorCode;
  status?: number;
}

export function classifyAuditError(error: unknown): AuditError {
  if (error instanceof FetchHtmlError) {
    return classifyFetchHtmlError(error);
  }

  const message = errorMessage(error);
  if (message.startsWith('Audit URL')) {
    return { code: 'invalid-url' };
  }

  return { code: 'generic' };
}

export function saveFailedError(): AuditError {
  return { code: 'save-failed' };
}

function classifyFetchHtmlError(error: FetchHtmlError): AuditError {
  if (error.message.startsWith('Timed out')) {
    return { code: 'timeout' };
  }

  if (error.message.startsWith('Expected HTML')) {
    return { code: 'not-html' };
  }

  if (error.status != null && error.status >= 400) {
    return {
      code: 'http',
      status: error.status,
    };
  }

  return { code: 'unreachable' };
}

function errorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return '';
}
