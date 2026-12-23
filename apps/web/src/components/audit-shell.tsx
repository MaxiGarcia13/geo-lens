'use client';

import type { ReactNode } from 'react';
import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages, LandingMessages } from '#/i18n/types.js';
import { BrandLockup, Breadcrumbs } from '@geo-lens/auditor';
import appIcon from '@geo-lens/ui/icons/app-icon.png';
import { usePathname } from 'next/navigation';
import { AuditNavRail } from '#/components/audit-nav-rail.js';
import { LocaleSwitcher } from '#/components/locale-switcher.js';
import { ThemeSwitcher } from '#/components/theme-switcher.js';
import { WebAuditLink } from '#/components/web-audit-link.js';
import { auditBreadcrumbTrail } from '#/utils/audit-breadcrumb-trail.js';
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
  const pathname = usePathname();
  const crumbs = auditBreadcrumbTrail(pathname, locale, audit);

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 border-b border-border bg-card">
        <div className="flex min-h-14 flex-wrap items-center gap-x-4 gap-y-2 py-2 pr-6 pl-4 lg:pr-8">
          <BrandLockup
            brand={audit.shell.brand}
            logoSrc={imageSrc(appIcon)}
            href={landingPath(locale)}
            linkComponent={WebAuditLink}
          />
          <div className="ml-auto flex flex-wrap items-center gap-4 md:order-last">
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
          <Breadcrumbs
            className="order-last w-full md:order-none md:w-auto md:flex-1"
            items={crumbs}
            navLabel={audit.shell.breadcrumbs.navLabel}
            linkComponent={WebAuditLink}
          />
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
