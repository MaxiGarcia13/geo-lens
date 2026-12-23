'use client';

import type { HistoryItem } from '@geo-lens/auditor';
import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages } from '#/i18n/types.js';
import { RecentAudits } from '@geo-lens/auditor';
import { WebAuditLink } from '#/components/web-audit-link.js';
import { auditHistoryPath, auditResultPath } from '#/utils/audit-paths.js';

export interface AuditRecentAuditsProps {
  locale: WebLocale;
  messages: AuditMessages;
  items: HistoryItem[] | null;
  className?: string;
}

export function AuditRecentAudits({
  locale,
  messages,
  items,
  className,
}: AuditRecentAuditsProps) {
  return (
    <RecentAudits
      className={className}
      items={items}
      locale={locale}
      messages={messages}
      recentTitle={messages.home.recentTitle}
      historyHref={auditHistoryPath(locale)}
      resultHref={(auditId) => auditResultPath(locale, auditId)}
      linkComponent={WebAuditLink}
    />
  );
}
