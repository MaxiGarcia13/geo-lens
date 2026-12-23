import type { FetchAuditError, FetchAuditErrorCode } from '@geo-lens/auditor';
import { classifyFetchAuditError } from '@geo-lens/auditor';

export type AuditErrorCode = FetchAuditErrorCode | 'save-failed';

export interface AuditError {
  code: AuditErrorCode;
  status?: number;
}

export function classifyAuditError(error: unknown): AuditError {
  return classifyFetchAuditError(error);
}

export function saveFailedError(): AuditError {
  return { code: 'save-failed' };
}

export type { FetchAuditError };
