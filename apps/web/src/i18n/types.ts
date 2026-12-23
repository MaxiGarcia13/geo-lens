import type { AuditorMessages } from '@geo-lens/auditor';

export interface LandingMessages {
  meta: {
    title: string;
    description: string;
  };
  header: {
    localeGroup: string;
    themeGroup: string;
    themeLight: string;
    themeDark: string;
    navLabel: string;
    navHow: string;
    navDesktop: string;
    navWeb: string;
    openWebCta: string;
    downloadCta: string;
  };
  hero: {
    tag: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    meta: string;
  };
  preview: {
    brand: string;
    url: string;
    status: string;
    scoreLabel: string;
    maxLabel: string;
    briefLabel: string;
    briefValue: string;
    gapsTitle: string;
    gapReady: string;
    gapMissing: string;
    topAction: string;
    cta: string;
  };
  bento: {
    clarityTitle: string;
    clarityBody: string;
    readinessTitle: string;
    readinessBody: string;
    briefTitle: string;
    briefBody: string;
    desktopTitle: string;
    desktopBody: string;
    sqliteTitle: string;
    sqliteBody: string;
  };
  downloads: {
    macos: string;
    windows: string;
    linux: string;
  };
  banner: {
    title: string;
    description: string;
    cta: string;
  };
  footer: {
    tag: string;
    desktop: string;
    web: string;
    mcp: string;
    github: string;
  };
}

export interface AuditMessages extends AuditorMessages {
  shell: AuditorMessages['shell'] & {
    landing: string;
    navLabel: string;
  };
  home: AuditorMessages['home'] & {
    recentTitle: string;
  };
  guide: AuditorMessages['guide'] & {
    overallBody: string;
  };
  result: AuditorMessages['result'] & {
    actionPlanCta: string;
    newAuditCta: string;
    missing: string;
  };
  actionPlan: AuditorMessages['actionPlan'] & {
    backToResult: string;
  };
  history: AuditorMessages['history'] & {
    description: string;
  };
  errors: AuditorMessages['errors'] & {
    blockedUrl: string;
  };
}

export interface WebMessages extends LandingMessages {
  audit: AuditMessages;
}
