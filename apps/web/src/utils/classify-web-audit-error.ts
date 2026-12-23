import { FetchHtmlError } from '@geo-lens/analysis';
import { UnsafeAuditUrlError } from './assert-public-audit-url.js';

export type WebAuditErrorCode
  = | 'invalid-url'
    | 'blocked-url'
    | 'unreachable'
    | 'timeout'
    | 'http'
    | 'not-html'
    | 'generic';

export interface WebAuditError {
  code: WebAuditErrorCode;
  status?: number;
}

export function classifyWebAuditError(error: unknown): WebAuditError {
  if (error instanceof UnsafeAuditUrlError) {
    return { code: 'blocked-url' };
  }

  if (error instanceof FetchHtmlError) {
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

function classifyFetchHtmlError(error: FetchHtmlError): WebAuditError {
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
