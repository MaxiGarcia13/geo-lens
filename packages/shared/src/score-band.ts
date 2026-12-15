export const SCORE_BANDS = ['good', 'warn', 'bad'] as const;

export type ScoreBand = (typeof SCORE_BANDS)[number];

export const SCORE_BAND_THRESHOLDS = {
  goodMin: 70,
  warnMin: 40,
} as const;

export function scoreBandFromScore(score: number): ScoreBand {
  if (score >= SCORE_BAND_THRESHOLDS.goodMin) {
    return 'good';
  }
  if (score >= SCORE_BAND_THRESHOLDS.warnMin) {
    return 'warn';
  }
  return 'bad';
}
