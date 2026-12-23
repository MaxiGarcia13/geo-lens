import type { DimensionScore, Finding } from '@geo-lens/shared';
import type { SiteReadinessInput } from './site-readiness-input.js';
import { impactRank } from './impact-rank.js';
import { runSiteReadinessChecks } from './site-readiness-checks.js';
import { siteReadinessVerdict } from './verdict.js';

export interface SiteReadinessScore {
  score: number;
  verdict: string;
  dimension: DimensionScore;
  findings: Finding[];
}

export function scoreSiteReadiness(input: SiteReadinessInput): SiteReadinessScore {
  const checks = runSiteReadinessChecks(input);
  const maxPoints = checks.reduce((sum, check) => sum + check.maxPoints, 0);
  const earnedPoints = checks.reduce((sum, check) => sum + check.points, 0);
  const score = maxPoints === 0
    ? 0
    : Math.round((earnedPoints / maxPoints) * 100);

  const findings = checks
    .flatMap((check) => {
      if (check.finding == null) {
        return [];
      }

      const finding: Finding = {
        ...check.finding,
        dimensionId: 'site-readiness',
        status: 'pending',
      };
      return [finding];
    })
    .sort((left, right) => {
      const leftPass = left.kind === 'pass'
        ? 1
        : 0;
      const rightPass = right.kind === 'pass'
        ? 1
        : 0;
      if (leftPass !== rightPass) {
        return leftPass - rightPass;
      }
      const byImpact = impactRank(left.impact) - impactRank(right.impact);
      if (byImpact !== 0) {
        return byImpact;
      }
      return left.id.localeCompare(right.id);
    });

  return {
    score,
    verdict: siteReadinessVerdict(score),
    dimension: {
      id: 'site-readiness',
      score,
    },
    findings,
  };
}
