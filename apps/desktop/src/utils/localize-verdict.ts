import type { AuditResult, ScoreBand } from '@geo-lens/shared';
import { scoreBandFromScore } from '@geo-lens/shared';
import type { TFunction } from 'i18next';

export function localizeVerdict(result: AuditResult, t: TFunction): string {
  const siteScore = result.dimensions.find((dimension) => dimension.id === 'site-readiness')?.score;
  const aiScore = result.dimensions.find((dimension) => dimension.id === 'ai-visibility')?.score;

  if (siteScore == null || aiScore == null) {
    return siteReadinessVerdictCopy(result.score, t);
  }

  if (result.score >= 80) {
    return t('verdicts.compositeStrong');
  }
  if (aiScore < siteScore - 15) {
    return t('verdicts.compositeSiteAhead');
  }
  if (siteScore < aiScore - 15) {
    return t('verdicts.compositeAiAhead');
  }
  return siteReadinessVerdictCopy(result.score, t);
}

function siteReadinessVerdictCopy(score: number, t: TFunction): string {
  const band: ScoreBand = scoreBandFromScore(score);
  if (band === 'good') {
    return t('verdicts.site.good');
  }
  if (band === 'warn') {
    return t('verdicts.site.warn');
  }
  return t('verdicts.site.bad');
}
