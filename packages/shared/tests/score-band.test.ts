import { describe, expect, it } from 'vitest';
import { scoreBandFromScore } from '../src/score-band.js';

describe('scoreBandFromScore', () => {
  it('returns good for scores at or above 80', () => {
    expect(scoreBandFromScore(80)).toBe('good');
    expect(scoreBandFromScore(100)).toBe('good');
  });

  it('returns warn for scores from 40 up to 79', () => {
    expect(scoreBandFromScore(40)).toBe('warn');
    expect(scoreBandFromScore(70)).toBe('warn');
    expect(scoreBandFromScore(79)).toBe('warn');
  });

  it('returns bad for scores below 40', () => {
    expect(scoreBandFromScore(39)).toBe('bad');
    expect(scoreBandFromScore(0)).toBe('bad');
  });
});
