import type { Finding, Impact } from '@geo-lens/shared';

const IMPACT_RANK: Record<Impact, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export function rankFindingsByImpact(findings: Finding[]): Finding[] {
  return [...findings].sort(
    (left, right) => IMPACT_RANK[left.impact] - IMPACT_RANK[right.impact],
  );
}
