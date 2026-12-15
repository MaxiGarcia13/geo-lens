import { scoreBandFromScore } from '@geo-lens/shared';

export function aiVisibilityVerdict(score: number): string {
  const band = scoreBandFromScore(score);
  if (band === 'good') {
    return 'Strong AI answer visibility for this brand';
  }
  if (band === 'warn') {
    return 'AI visibility needs work — models rarely mention or cite you';
  }
  return 'AI visibility is blocked — models do not surface this brand';
}
