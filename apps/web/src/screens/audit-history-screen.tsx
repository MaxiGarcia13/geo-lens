'use client';

import type { HistoryItem } from '@geo-lens/auditor';
import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages } from '#/i18n/types.js';
import { HistoryView } from '@geo-lens/auditor';
import { useEffect, useState } from 'react';
import { WebAuditLink } from '#/components/web-audit-link.js';
import { listStoredAudits } from '#/utils/audit-history.js';
import { auditResultPath } from '#/utils/audit-paths.js';

export interface AuditHistoryScreenProps {
  locale: WebLocale;
  messages: AuditMessages;
}

export function AuditHistoryScreen({
  locale,
  messages,
}: AuditHistoryScreenProps) {
  const [items, setItems] = useState<HistoryItem[] | null>(null);

  useEffect(() => {
    setItems(listStoredAudits().map((item) => ({
      id: item.id,
      brand: item.result.input.brand,
      url: item.result.input.url,
      score: item.result.score,
      createdAt: item.result.createdAt,
    })));
  }, []);

  return (
    <HistoryView
      items={items}
      locale={locale}
      messages={messages}
      description={messages.history.description}
      resultHref={(auditId) => auditResultPath(locale, auditId)}
      linkComponent={WebAuditLink}
    />
  );
}
