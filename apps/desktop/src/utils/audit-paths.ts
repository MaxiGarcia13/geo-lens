export function auditHomePath(): string {
  return '/audit';
}

export function auditAnalyzingPath(): string {
  return '/audit/analyzing';
}

export function auditResultPath(auditId: string): string {
  return `/audit/${auditId}/result`;
}

export function auditActionPlanPath(auditId: string): string {
  return `/audit/${auditId}/action-plan`;
}

export function parseAuditIdFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/audit\/([^/]+)\/(?:result|action-plan)\/?$/);
  if (!match) {
    return null;
  }

  const auditId = match[1];
  if (auditId === 'analyzing') {
    return null;
  }

  return auditId;
}
