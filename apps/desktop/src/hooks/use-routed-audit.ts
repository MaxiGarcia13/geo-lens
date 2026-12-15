import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { useAuditStore } from '#/stores/audit-store.js';

type LoadStatus = 'ready' | 'loading' | 'missing';

export function useRoutedAudit() {
  const { auditId } = useParams<{ auditId: string }>();
  const result = useAuditStore((state) => state.result);
  const openHistoryAudit = useAuditStore((state) => state.openHistoryAudit);
  const [status, setStatus] = useState<LoadStatus>(() => {
    if (auditId && result?.id === auditId) {
      return 'ready';
    }
    return auditId
      ? 'loading'
      : 'missing';
  });

  useEffect(() => {
    if (!auditId) {
      setStatus('missing');
      return;
    }

    if (result?.id === auditId) {
      setStatus('ready');
      return;
    }

    let cancelled = false;
    setStatus('loading');

    void openHistoryAudit(auditId).then((opened) => {
      if (cancelled) {
        return;
      }
      setStatus(opened
        ? 'ready'
        : 'missing');
    });

    return () => {
      cancelled = true;
    };
  }, [auditId, openHistoryAudit, result?.id]);

  return {
    auditId,
    result: result?.id === auditId
      ? result
      : null,
    status,
  };
}
