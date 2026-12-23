import type { HistoryItem } from '@geo-lens/auditor';
import { HistoryView } from '@geo-lens/auditor';
import { cn } from '@geo-lens/ui';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { useAuditorMessages } from '#/hooks/use-auditor-messages.js';
import { useAuditStore } from '#/stores/audit-store.js';
import { auditResultPath } from '#/utils/audit-paths.js';

export interface HistoryScreenProps {
  className?: string;
}

export function HistoryScreen({ className }: HistoryScreenProps) {
  const { t, i18n } = useTranslation();
  const messages = useAuditorMessages();
  const navigate = useNavigate();
  const historyItems = useAuditStore((state) => state.historyItems);
  const historyLoaded = useAuditStore((state) => state.historyLoaded);
  const loadHistory = useAuditStore((state) => state.loadHistory);
  const openHistoryAudit = useAuditStore((state) => state.openHistoryAudit);

  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  async function handleSelect(id: string) {
    const opened = await openHistoryAudit(id);
    if (opened) {
      void navigate(auditResultPath(id));
    }
  }

  const items: HistoryItem[] | null = historyLoaded
    ? historyItems.map((item) => ({
        id: item.id,
        brand: item.brand,
        url: item.url,
        score: item.score,
        createdAt: item.createdAt,
      }))
    : null;

  return (
    <HistoryView
      className={cn('mx-0', className)}
      items={items}
      locale={i18n.language}
      messages={messages}
      description={t('history.description')}
      resultHref={auditResultPath}
      onOpen={(id) => {
        void handleSelect(id);
      }}
    />
  );
}
