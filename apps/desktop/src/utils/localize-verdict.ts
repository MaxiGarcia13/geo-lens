import type { AuditResult, ScoreBand } from '@geo-lens/shared';
import type { TFunction } from 'i18next';
import { scoreBandFromScore } from '@geo-lens/shared';

export function localizeVerdict(result: AuditResult, t: TFunction): string {
  const siteScore = result.dimensions.find((dimension) => dimension.id === 'site-readiness')?.score
    ?? result.score;
  return siteReadinessVerdictCopy(siteScore, t);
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
