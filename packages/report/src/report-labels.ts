import type { DimensionId, Impact } from '@geo-lens/shared';

export interface ReportLabels {
  title: string;
  scoreLabel: string;
  dimensionsTitle: string;
  gapsTitle: string;
  strengthsTitle: string;
  briefTitle: string;
  briefCategoryLabel: string;
  briefAudienceLabel: string;
  briefAnswersTitle: string;
  briefMissingTitle: string;
  promptsTitle: string;
  promptsMissingCategory: string;
  dimensionLabels: Record<DimensionId, string>;
  impactLabels: Record<Impact, string>;
}

export const DEFAULT_REPORT_LABELS: ReportLabels = {
  title: 'Geo Lens audit report',
  scoreLabel: 'Overall score',
  dimensionsTitle: 'Dimensions',
  gapsTitle: 'Actionable gaps',
  strengthsTitle: 'What’s working',
  briefTitle: 'How AI reads your page',
  briefCategoryLabel: 'Category',
  briefAudienceLabel: 'Audience',
  briefAnswersTitle: 'Questions your page answers',
  briefMissingTitle: 'What AI could not find',
  promptsTitle: 'Prompts to try yourself',
  promptsMissingCategory:
    'The category could not be determined, so there are no prompts to try.',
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
