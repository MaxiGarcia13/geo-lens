import type { BreadcrumbItem } from '@geo-lens/auditor';
import { Breadcrumbs as SharedBreadcrumbs } from '@geo-lens/auditor';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import { DesktopAuditLink } from '#/components/desktop-audit-link.js';
import { breadcrumbTrailForPath } from './breadcrumb-trail.js';

export interface BreadcrumbsProps {
  className?: string;
}

export function Breadcrumbs({ className }: BreadcrumbsProps) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const items: BreadcrumbItem[] = breadcrumbTrailForPath(pathname).map((item) => ({
    label: t(item.labelKey),
    href: item.to,
  }));

  return (
    <SharedBreadcrumbs
      className={className}
      items={items}
      navLabel={t('shell.breadcrumbs.navLabel')}
      linkComponent={DesktopAuditLink}
    />
  );
}
