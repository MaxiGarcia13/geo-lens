import type { BreadcrumbItem } from '@geo-lens/auditor';
import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages } from '#/i18n/types.js';
import {
  auditAnalyzingPath,
  auditGuidePath,
  auditHistoryPath,
  auditHomePath,
  auditResultPath,
} from './audit-paths.js';

export function auditBreadcrumbTrail(
  pathname: string,
  locale: WebLocale,
  messages: AuditMessages,
): BreadcrumbItem[] {
  const homeHref = auditHomePath(locale);

  if (pathname === homeHref || pathname === `${homeHref}/`) {
    return [];
  }

  if (pathname === auditAnalyzingPath(locale)) {
    return [
      { label: messages.shell.newAudit, href: homeHref },
      { label: messages.analyzing.title },
    ];
  }

  const planMatch = pathname.match(new RegExp(`^/${locale}/audit/([^/]+)/plan/?$`));
  if (planMatch?.[1] && planMatch[1] !== 'analyzing') {
    const auditId = planMatch[1];
    return [
      { label: messages.shell.newAudit, href: homeHref },
      {
        label: messages.shell.breadcrumbs.result,
        href: auditResultPath(locale, auditId),
      },
      { label: messages.actionPlan.title },
    ];
  }

  const resultMatch = pathname.match(new RegExp(`^/${locale}/audit/([^/]+)/?$`));
  if (resultMatch?.[1] && resultMatch[1] !== 'analyzing') {
    return [
      { label: messages.shell.newAudit, href: homeHref },
      { label: messages.shell.breadcrumbs.result },
    ];
  }

  if (pathname === auditHistoryPath(locale) || pathname === `${auditHistoryPath(locale)}/`) {
    return [
      { label: messages.history.title },
    ];
  }

  if (pathname === auditGuidePath(locale) || pathname === `${auditGuidePath(locale)}/`) {
    return [
      { label: messages.guide.title },
    ];
  }

  return [];
}
