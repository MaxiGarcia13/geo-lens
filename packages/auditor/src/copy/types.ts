import type { Impact, ScoreBand } from '@geo-lens/shared';

export interface FindingCopy {
  problem: string;
  whatToDo: string;
}

export type LocalizedFindingId
  = | 'ai-probe-empty'
    | 'ai-category-missing'
    | 'brand-absent-from-category'
    | 'competitors-outrank-brand'
    | 'domain-not-cited'
    | 'page-text-thin'
    | 'page-brief-missing-info'
    | 'positioning-mismatch'
    | 'positioning-partial'
    | 'missing-title'
    | 'title-too-short'
    | 'title-too-long'
    | 'title'
    | 'missing-meta-description'
    | 'meta-description-too-short'
    | 'meta-description'
    | 'missing-h1'
    | 'multiple-h1'
    | 'h1'
    | 'missing-robots-txt'
    | 'robots-txt'
    | 'ai-bots-unknown'
    | 'ai-bots-blocked'
    | 'ai-bots-partially-blocked'
    | 'ai-bots'
    | 'missing-json-ld'
    | 'json-ld-weak-types'
    | 'json-ld'
    | 'missing-llms-txt'
    | 'llms-txt-too-thin'
    | 'llms-txt';

export interface AuditorMessages {
  shell: {
    brand: string;
    back: string;
    newAudit: string;
    history: string;
    guide: string;
    breadcrumbs: {
      navLabel: string;
      result: string;
    };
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
    viewHistory: string;
    recentEmpty: string;
    colBrand: string;
    colScore: string;
    colChecked: string;
    colAction: string;
    scoreValue: string;
    openLabel: string;
  };
  analyzing: {
    title: string;
    description: string;
    steps: {
      crawl: string;
      score: string;
      brief: string;
    };
  };
  result: {
    bandLabels: Record<ScoreBand, string>;
    dimensionLabel: string;
    dimensionUnmeasured: string;
    impactLabels: Record<Impact, string>;
    gapsTitle: string;
    strengthsTitle: string;
  };
  actionPlan: {
    title: string;
    description: string;
    empty: string;
    impactLabels: Record<Impact, string>;
  };
  history: {
    title: string;
    empty: string;
    openLabel: string;
    bandLabels: Record<ScoreBand, string>;
  };
  verdicts: Record<ScoreBand, string>;
  errors: {
    invalidUrl: string;
    unreachable: string;
    timeout: string;
    http: string;
    notHtml: string;
    generic: string;
  };
  findings: Record<LocalizedFindingId, FindingCopy>;
  guide: {
    title: string;
    intro: string;
    siteReadinessTitle: string;
    siteReadinessBody: string;
    siteChecks: string[];
    overallTitle: string;
    gapsTitle: string;
    gapsBody: string;
  };
}
