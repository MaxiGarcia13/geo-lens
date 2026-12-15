import { describe, expect, it } from 'vitest';
import { compositeScore } from '../src/score/composite-score.js';

describe('compositeScore', () => {
  it('returns site score when AI score is absent', () => {
    expect(compositeScore(84, null)).toBe(84);
  });

  it('weights site readiness higher than AI visibility', () => {
    expect(compositeScore(100, 0)).toBe(70);
    expect(compositeScore(80, 50)).toBe(71);
  });
});
