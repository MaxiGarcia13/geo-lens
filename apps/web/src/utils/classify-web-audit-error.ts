import type { FetchAuditErrorCode } from '@geo-lens/auditor';
import { classifyFetchAuditError } from '@geo-lens/auditor';
import { UnsafeAuditUrlError } from './assert-public-audit-url.js';

export type WebAuditErrorCode = FetchAuditErrorCode | 'blocked-url';

export interface WebAuditError {
  code: WebAuditErrorCode;
  status?: number;
}

export function classifyWebAuditError(error: unknown): WebAuditError {
  if (error instanceof UnsafeAuditUrlError) {
    return { code: 'blocked-url' };
  }

  return classifyFetchAuditError(error);
}
