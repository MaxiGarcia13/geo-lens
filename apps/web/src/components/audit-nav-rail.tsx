'use client';

import type { ReactNode } from 'react';
import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages } from '#/i18n/types.js';
import { Button, cn } from '@geo-lens/ui';
import { BookOpen, History, Radar } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
          <AuditNavItem
            href={auditHomePath(locale)}
            label={messages.shell.newAudit}
            active={activeNav === 'home'}
            icon={<Radar className="size-5" aria-hidden="true" />}
          />
          <AuditNavItem
            href={auditHistoryPath(locale)}
            label={messages.shell.history}
            active={activeNav === 'history'}
            icon={<History className="size-5" aria-hidden="true" />}
          />
          <AuditNavItem
            href={auditGuidePath(locale)}
            label={messages.shell.guide}
            active={activeNav === 'guide'}
            icon={<BookOpen className="size-5" aria-hidden="true" />}
          />
        </nav>
      </div>
    </aside>
  );
}

function AuditNavItem({
  href,
  label,
  active,
  icon,
}: {
  href: string;
  label: string;
  active: boolean;
  icon: ReactNode;
}) {
  return (
    <Button
      asChild
      variant={active ? 'default' : 'ghost'}
      size="icon"
      className={cn(!active && 'text-muted-foreground hover:bg-muted hover:text-foreground')}
    >
      <Link
        href={href}
        title={label}
        aria-label={label}
        aria-current={active ? 'page' : undefined}
      >
        {icon}
      </Link>
    </Button>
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
