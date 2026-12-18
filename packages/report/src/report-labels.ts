import type { DimensionId, Impact } from '@geo-lens/shared';

export interface ReportLabels {
  title: string;
  scoreLabel: string;
  dimensionsTitle: string;
  gapsTitle: string;
  strengthsTitle: string;
  evidenceTitle: string;
  brandMentioned: string;
  brandNotMentioned: string;
  domainCited: string;
  domainNotCited: string;
  dimensionLabels: Record<DimensionId, string>;
  impactLabels: Record<Impact, string>;
}

export const DEFAULT_REPORT_LABELS: ReportLabels = {
  title: 'Geo Lens audit report',
  scoreLabel: 'Overall score',
  dimensionsTitle: 'Dimensions',
  gapsTitle: 'Actionable gaps',
  strengthsTitle: 'What’s working',
  evidenceTitle: 'AI answer evidence',
  brandMentioned: 'Brand mentioned',
  brandNotMentioned: 'Brand not mentioned',
  domainCited: 'Domain cited',
  domainNotCited: 'Domain not cited',
  dimensionLabels: {
    'site-readiness': 'Site readiness',
    'ai-visibility': 'AI visibility',
  },
  impactLabels: {
    high: 'High impact',
    medium: 'Medium impact',
    low: 'Low impact',
  },
};
