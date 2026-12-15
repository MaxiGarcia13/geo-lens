import { describe, expect, it } from 'vitest';
import { isSiteGapFinding } from '../src/is-site-gap-finding.js';

describe('isSiteGapFinding', () => {
  it('excludes AI measurement failures', () => {
    expect(isSiteGapFinding({
      id: 'ai-probe-empty',
      dimensionId: 'ai-visibility',
      impact: 'high',
      problem: 'x',
      whatToDo: 'y',
      status: 'pending',
    })).toBe(false);
  });

  it('keeps site readiness findings', () => {
    expect(isSiteGapFinding({
      id: 'missing-h1',
      dimensionId: 'site-readiness',
      impact: 'high',
      problem: 'x',
      whatToDo: 'y',
      status: 'pending',
    })).toBe(true);
  });
});
