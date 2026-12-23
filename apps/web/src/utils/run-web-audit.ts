import type { AuditResult } from '@geo-lens/shared';
import type { WebAuditError } from '#/utils/classify-web-audit-error.js';

export class WebAuditRequestError extends Error {
  readonly auditError: WebAuditError;

  constructor(auditError: WebAuditError) {
    super(auditError.code);
    this.name = 'WebAuditRequestError';
    this.auditError = auditError;
  }
}

export async function runWebAudit(input: {
  url: string;
  brand: string;
}): Promise<AuditResult> {
  let response: Response;
  try {
    response = await fetch('/api/audit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url: input.url,
        brand: input.brand,
      }),
    });
  } catch {
    throw new WebAuditRequestError({ code: 'unreachable' });
  }

  const payload = await readJson(response);
  if (!response.ok) {
    throw new WebAuditRequestError(errorFromPayload(payload));
  }

  if (!isAuditResult(payload)) {
    throw new WebAuditRequestError({ code: 'generic' });
  }

  return payload;
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

function errorFromPayload(payload: unknown): WebAuditError {
  if (!payload || typeof payload !== 'object' || !('error' in payload)) {
    return { code: 'generic' };
  }

  const error = (payload as { error: unknown }).error;
  if (!error || typeof error !== 'object' || !('code' in error)) {
    return { code: 'generic' };
  }

  const code = (error as WebAuditError).code;
  const status = (error as WebAuditError).status;
  if (
    code === 'invalid-url'
    || code === 'blocked-url'
    || code === 'unreachable'
    || code === 'timeout'
    || code === 'http'
    || code === 'not-html'
    || code === 'generic'
  ) {
    return status == null
      ? { code }
      : { code, status };
  }

  return { code: 'generic' };
}

function isAuditResult(value: unknown): value is AuditResult {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const result = value as AuditResult;
  return typeof result.score === 'number'
    && Array.isArray(result.findings)
    && Array.isArray(result.dimensions)
    && typeof result.createdAt === 'string'
    && typeof result.input?.url === 'string';
}
