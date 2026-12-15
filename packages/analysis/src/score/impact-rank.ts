import type { Impact } from '@geo-lens/shared';

export function impactRank(impact: Impact): number {
  if (impact === 'high') {
    return 0;
  }
  if (impact === 'medium') {
    return 1;
  }
  return 2;
}
