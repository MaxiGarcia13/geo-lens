export const PENDING_AUDIT_KEY = 'geo-lens.web.pending-audit';
export const LAST_WEB_AUDIT_ID_KEY = 'geo-lens.web.last-audit-id';

export interface PendingAudit {
  url: string;
  brand: string;
}

export function savePendingAudit(pending: PendingAudit): void {
  window.sessionStorage.setItem(PENDING_AUDIT_KEY, JSON.stringify(pending));
}

export function readPendingAudit(): PendingAudit | null {
  try {
    const raw = window.sessionStorage.getItem(PENDING_AUDIT_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as PendingAudit;
    if (typeof parsed.url !== 'string') {
      return null;
    }
    return {
      url: parsed.url,
      brand: typeof parsed.brand === 'string'
        ? parsed.brand
        : '',
    };
  } catch {
    return null;
  }
}

export function clearPendingAudit(): void {
  window.sessionStorage.removeItem(PENDING_AUDIT_KEY);
}

export function saveLastAuditId(auditId: string): void {
  window.sessionStorage.setItem(LAST_WEB_AUDIT_ID_KEY, auditId);
}

export function readLastAuditId(): string | null {
  return window.sessionStorage.getItem(LAST_WEB_AUDIT_ID_KEY);
}

export function clearLastAuditId(): void {
  window.sessionStorage.removeItem(LAST_WEB_AUDIT_ID_KEY);
}
