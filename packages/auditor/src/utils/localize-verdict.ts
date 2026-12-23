import type { AuditResult, ScoreBand } from '@geo-lens/shared';
import type { AuditorMessages } from '#/copy/types.js';
import { scoreBandFromScore } from '@geo-lens/shared';

export function localizeVerdict(
  result: AuditResult,
  messages: AuditorMessages,
): string {
  const siteScore = result.dimensions.find((dimension) => dimension.id === 'site-readiness')?.score
    ?? result.score;
  const band: ScoreBand = scoreBandFromScore(siteScore);
  return messages.verdicts[band];
}
