import {
  auditHomePath,
  auditResultPath,
  parseAuditIdFromPath,
} from '#/utils/audit-paths.js';

export const BREADCRUMB_LABEL_KEYS = [
  'shell.home',
  'shell.breadcrumbs.result',
  'analyzing.title',
  'actionPlan.title',
  'history.title',
  'guide.title',
  'guide.scores.title',
  'guide.mcp.title',
  'guide.keys.title',
  'settings.title',
  'settings.sections.general',
  'settings.sections.appearance',
  'settings.sections.apiKeys',
] as const;

export type BreadcrumbLabelKey = (typeof BREADCRUMB_LABEL_KEYS)[number];

export interface BreadcrumbTrailItem {
  labelKey: BreadcrumbLabelKey;
  to?: string;
}

export function breadcrumbTrailForPath(pathname: string): BreadcrumbTrailItem[] {
  if (pathname === '/' || pathname === '/audit' || pathname.length === 0) {
    return [];
  }

  if (pathname.startsWith('/audit/analyzing')) {
    return [
      {
        labelKey: 'shell.home',
        to: auditHomePath(),
      },
      { labelKey: 'analyzing.title' },
    ];
  }

  const auditId = parseAuditIdFromPath(pathname);
  if (auditId && pathname.includes('/action-plan')) {
    return [
      {
        labelKey: 'shell.home',
        to: auditHomePath(),
      },
      {
        labelKey: 'shell.breadcrumbs.result',
        to: auditResultPath(auditId),
      },
      { labelKey: 'actionPlan.title' },
    ];
  }

  if (auditId && pathname.includes('/result')) {
    return [
      {
        labelKey: 'shell.home',
        to: auditHomePath(),
      },
      { labelKey: 'shell.breadcrumbs.result' },
    ];
  }

  if (pathname.startsWith('/history')) {
    return [
      { labelKey: 'history.title' },
    ];
  }

  if (pathname.startsWith('/guide')) {
    const section = guideSectionCrumb(pathname);
    return [
      {
        labelKey: 'guide.title',
        to: section.length > 0
          ? '/guide/scores'
          : undefined,
      },
      ...section,
    ];
  }

  if (pathname.startsWith('/settings')) {
    const section = settingsSectionCrumb(pathname);
    return [
      {
        labelKey: 'settings.title',
        to: section.length > 0
          ? '/settings/general'
          : undefined,
      },
      ...section,
    ];
  }

  return [];
}

function guideSectionCrumb(pathname: string): BreadcrumbTrailItem[] {
  if (pathname.includes('/mcp')) {
    return [
      { labelKey: 'guide.mcp.title' },
    ];
  }
  if (pathname.includes('/keys')) {
    return [
      { labelKey: 'guide.keys.title' },
    ];
  }
  if (pathname.includes('/scores')) {
    return [
      { labelKey: 'guide.scores.title' },
    ];
  }
  return [];
}

function settingsSectionCrumb(pathname: string): BreadcrumbTrailItem[] {
  if (pathname.includes('/appearance')) {
    return [
      { labelKey: 'settings.sections.appearance' },
    ];
  }
  if (pathname.includes('/api-keys')) {
    return [
      { labelKey: 'settings.sections.apiKeys' },
    ];
  }
  if (pathname.includes('/general')) {
    return [
      { labelKey: 'settings.sections.general' },
    ];
  }
  return [];
}
