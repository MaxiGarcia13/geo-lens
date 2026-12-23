import type { AuditResult } from '@geo-lens/shared';

export const WEB_AUDIT_HISTORY_KEY = 'geo-lens.web.audits';
export const MAX_WEB_AUDIT_HISTORY = 20;

export interface StoredAudit {
  id: string;
  result: AuditResult;
}

export function listStoredAudits(): StoredAudit[] {
  return readAudits();
}

export function getStoredAudit(auditId: string): StoredAudit | null {
  return readAudits().find((entry) => entry.id === auditId) ?? null;
}

export function saveStoredAudit(result: AuditResult): StoredAudit {
  const id = result.id ?? crypto.randomUUID();
  const stored: StoredAudit = {
    id,
    result: {
      ...result,
      id,
    },
  };

  const next = [
    stored,
    ...readAudits().filter((entry) => entry.id !== stored.id),
  ].slice(0, MAX_WEB_AUDIT_HISTORY);

  writeAudits(next);
  return stored;
}

function readAudits(): StoredAudit[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(WEB_AUDIT_HISTORY_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(isStoredAudit);
  } catch {
    return [];
  }
}

function writeAudits(audits: StoredAudit[]): void {
  window.localStorage.setItem(WEB_AUDIT_HISTORY_KEY, JSON.stringify(audits));
}

function isStoredAudit(value: unknown): value is StoredAudit {
  if (!value || typeof value !== 'object') {
    return false;
  }
  const entry = value as StoredAudit;
  return typeof entry.id === 'string' && typeof entry.result?.score === 'number';
}
