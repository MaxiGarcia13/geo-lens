export type FetchAuditErrorCode
  = | 'invalid-url'
    | 'unreachable'
    | 'timeout'
    | 'http'
    | 'not-html'
    | 'generic';

export interface FetchAuditError {
  code: FetchAuditErrorCode;
  status?: number;
}

export function classifyFetchAuditError(error: unknown): FetchAuditError {
  if (isFetchHtmlError(error)) {
    return classifyFetchHtmlError(error);
  }

  const message = error instanceof Error
    ? error.message
    : '';
  if (message.startsWith('Audit URL')) {
    return { code: 'invalid-url' };
  }

  return { code: 'generic' };
}

function isFetchHtmlError(
  error: unknown,
): error is Error & { status: number | null } {
  return error instanceof Error && error.name === 'FetchHtmlError';
}

function classifyFetchHtmlError(
  error: Error & { status: number | null },
): FetchAuditError {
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
