'use client';

import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages } from '#/i18n/types.js';
import { NavRailItem } from '@geo-lens/auditor';
import { BookOpen, History, Radar } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { WebAuditLink } from '#/components/web-audit-link.js';
import {
  auditGuidePath,
  auditHistoryPath,
  auditHomePath,
} from '#/utils/audit-paths.js';

type AuditNavId = 'home' | 'history' | 'guide';

export interface AuditNavRailProps {
  locale: WebLocale;
  messages: AuditMessages;
}

export function AuditNavRail({ locale, messages }: AuditNavRailProps) {
  const pathname = usePathname();
  const activeNav = navIdFromPath(pathname, locale);

  return (
    <aside
      aria-label={messages.shell.navLabel}
      className="flex w-16 shrink-0 flex-col items-center border-r border-border bg-card py-4"
    >
      <div className="flex flex-col items-center gap-6">
        <nav className="flex flex-col items-center gap-2">
          <NavRailItem
            href={auditHomePath(locale)}
            label={messages.shell.newAudit}
            active={activeNav === 'home'}
            icon={<Radar className="size-5" aria-hidden="true" />}
            linkComponent={WebAuditLink}
          />
          <NavRailItem
            href={auditHistoryPath(locale)}
            label={messages.shell.history}
            active={activeNav === 'history'}
            icon={<History className="size-5" aria-hidden="true" />}
            linkComponent={WebAuditLink}
          />
          <NavRailItem
            href={auditGuidePath(locale)}
            label={messages.shell.guide}
            active={activeNav === 'guide'}
            icon={<BookOpen className="size-5" aria-hidden="true" />}
            linkComponent={WebAuditLink}
          />
        </nav>
      </div>
    </aside>
  );
}

function navIdFromPath(pathname: string, locale: WebLocale): AuditNavId {
  if (pathname.startsWith(`/${locale}/history`)) {
    return 'history';
  }
  if (pathname.startsWith(`/${locale}/guide`)) {
    return 'guide';
  }
  return 'home';
}
