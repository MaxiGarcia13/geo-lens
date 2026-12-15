import type { Impact } from '@geo-lens/shared';

const IMPACT_CONTAINER: Record<Impact, string> = {
  high: 'bg-destructive-container text-destructive-container-foreground',
  medium: 'bg-warning-container text-warning-container-foreground',
  low: 'bg-muted text-muted-foreground',
};

export function impactContainerClass(impact: Impact): string {
  return IMPACT_CONTAINER[impact];
}
