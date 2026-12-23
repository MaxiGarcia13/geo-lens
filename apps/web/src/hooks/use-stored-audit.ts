'use client';

import type { StoredAudit } from '#/utils/audit-history.js';
import { useEffect, useState } from 'react';
import { getStoredAudit } from '#/utils/audit-history.js';

export type StoredAuditStatus = 'loading' | 'ready' | 'missing';

export function useStoredAudit(auditId: string): {
  stored: StoredAudit | null;
  status: StoredAuditStatus;
} {
  const [stored, setStored] = useState<StoredAudit | null>(null);
  const [status, setStatus] = useState<StoredAuditStatus>('loading');

  useEffect(() => {
    const next = getStoredAudit(auditId);
    setStored(next);
    setStatus(next ? 'ready' : 'missing');
  }, [auditId]);

  return { stored, status };
}
