'use client';

import type { ReactNode } from 'react';
import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages, LandingMessages } from '#/i18n/types.js';
import appIcon from '@geo-lens/ui/icons/app-icon.png';
import Link from 'next/link';
import { AuditNavRail } from '#/components/audit-nav-rail.js';
import { LocaleSwitcher } from '#/components/locale-switcher.js';
import { ThemeSwitcher } from '#/components/theme-switcher.js';
import { landingPath } from '#/utils/audit-paths.js';
import { imageSrc } from '#/utils/image-src.js';

export interface AuditShellProps {
  locale: WebLocale;
  landing: LandingMessages;
  audit: AuditMessages;
  children: ReactNode;
}

export function AuditShell({
  locale,
  landing,
  audit,
  children,
}: AuditShellProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 border-b border-border bg-card">
        <div className="flex min-h-14 flex-wrap items-center justify-between gap-4 py-2 pr-6 lg:pr-8">
          <Link href={landingPath(locale)} className="flex items-center">
            <span className="flex w-16 shrink-0 items-center justify-center">
              <img
                src={imageSrc(appIcon)}
                alt=""
                className="size-8 rounded-md"
              />
            </span>
            <span className="font-display text-base font-semibold text-foreground">
              Geo Lens
            </span>
          </Link>
          <div className="flex flex-wrap items-center gap-4">
            <LocaleSwitcher
              locale={locale}
              groupLabel={landing.header.localeGroup}
            />
            <ThemeSwitcher
              groupLabel={landing.header.themeGroup}
              lightLabel={landing.header.themeLight}
              darkLabel={landing.header.themeDark}
            />
          </div>
        </div>
      </header>
      <div className="flex min-h-0 flex-1">
        <AuditNavRail locale={locale} messages={audit} />
        <main className="flex flex-1 flex-col items-center px-6 py-10 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
