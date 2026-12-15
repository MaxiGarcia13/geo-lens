import type { ScoreBand } from '@geo-lens/shared';

const SCORE_BAND_TEXT: Record<ScoreBand, string> = {
  good: 'text-success',
  warn: 'text-warning',
  bad: 'text-destructive',
};

const SCORE_BAND_FILL: Record<ScoreBand, string> = {
  good: 'bg-success',
  warn: 'bg-warning',
  bad: 'bg-destructive',
};

const SCORE_BAND_CONTAINER: Record<ScoreBand, string> = {
  good: 'bg-success-container text-success-container-foreground',
  warn: 'bg-warning-container text-warning-container-foreground',
  bad: 'bg-destructive-container text-destructive-container-foreground',
};

export function scoreBandTextClass(band: ScoreBand): string {
  return SCORE_BAND_TEXT[band];
}

export function scoreBandFillClass(band: ScoreBand): string {
  return SCORE_BAND_FILL[band];
}

export function scoreBandContainerClass(band: ScoreBand): string {
  return SCORE_BAND_CONTAINER[band];
}
