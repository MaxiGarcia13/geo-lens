import { scoreBandFromScore } from '@geo-lens/shared';

export function siteReadinessVerdict(score: number): string {
  const band = scoreBandFromScore(score);
  if (band === 'good') {
    return 'Strong site readiness for AI citation';
  }
  if (band === 'warn') {
    return 'Site readiness needs work before AI engines can cite you reliably';
  }
  return 'Site readiness is blocked for AI discovery';
}
