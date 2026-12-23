import type { AuditListItem } from '@geo-lens/db';
import { RecentAudits } from '@geo-lens/auditor';
import { useTranslation } from 'react-i18next';
import { DesktopAuditLink } from '#/components/desktop-audit-link.js';
import { useAuditorMessages } from '#/hooks/use-auditor-messages.js';
import { auditResultPath } from '#/utils/audit-paths.js';

export interface HomeRecentAuditsProps {
  items: AuditListItem[];
  loaded: boolean;
  onOpen: (id: string) => void;
  className?: string;
}

export function HomeRecentAudits({
  items,
  loaded,
  onOpen,
  className,
}: HomeRecentAuditsProps) {
  const { t, i18n } = useTranslation();
  const messages = useAuditorMessages();

  return (
    <RecentAudits
      className={className}
      items={loaded
        ? items.map((item) => ({
            id: item.id,
            brand: item.brand,
            url: item.url,
            score: item.score,
            createdAt: item.createdAt,
          }))
        : null}
      locale={i18n.language}
      messages={messages}
      recentTitle={t('home.recentTitle')}
      historyHref="/history"
      resultHref={auditResultPath}
      onOpen={onOpen}
      linkComponent={DesktopAuditLink}
    />
  );
}
