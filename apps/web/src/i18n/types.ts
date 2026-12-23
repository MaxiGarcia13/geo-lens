import type { Impact, ScoreBand } from '@geo-lens/shared';
import type { WebAuditErrorCode } from '#/utils/classify-web-audit-error.js';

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

export interface FindingCopy {
  problem: string;
  whatToDo: string;
}

export interface AuditMessages {
  shell: {
    newAudit: string;
    history: string;
    guide: string;
    landing: string;
    navLabel: string;
    back: string;
  };
  home: {
    title: string;
    description: string;
    brandLabel: string;
    brandPlaceholder: string;
    brandHint: string;
    urlLabel: string;
    urlPlaceholder: string;
    urlHint: string;
    submitLabel: string;
    recentTitle: string;
    viewHistory: string;
    recentEmpty: string;
    colBrand: string;
    colScore: string;
    colChecked: string;
    colAction: string;
    scoreValue: string;
    openLabel: string;
  };
  guide: {
    title: string;
    intro: string;
    siteReadinessTitle: string;
    siteReadinessBody: string;
    siteChecks: string[];
    overallTitle: string;
    overallBody: string;
    gapsTitle: string;
    gapsBody: string;
  };
  analyzing: {
    title: string;
    description: string;
    steps: {
      crawl: string;
      score: string;
    };
  };
  result: {
    bandLabels: Record<ScoreBand, string>;
    dimensionLabel: string;
    impactLabels: Record<Impact, string>;
    gapsTitle: string;
    strengthsTitle: string;
    actionPlanCta: string;
    newAuditCta: string;
    missing: string;
  };
  actionPlan: {
    title: string;
    description: string;
    empty: string;
    backToResult: string;
    impactLabels: Record<Impact, string>;
  };
  history: {
    title: string;
    description: string;
    empty: string;
    openLabel: string;
    bandLabels: Record<ScoreBand, string>;
  };
  verdicts: Record<ScoreBand, string>;
  errors: Record<WebAuditErrorCode, string>;
  findings: Record<string, FindingCopy>;
}

export interface WebMessages extends LandingMessages {
  audit: AuditMessages;
}
