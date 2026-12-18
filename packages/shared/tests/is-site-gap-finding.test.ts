import { describe, expect, it } from 'vitest';
import { isPassFinding } from '../src/is-pass-finding.js';
import { isSiteGapFinding } from '../src/is-site-gap-finding.js';

describe('isSiteGapFinding', () => {
  it('excludes AI measurement failures', () => {
    expect(isSiteGapFinding({
      id: 'ai-probe-empty',
      dimensionId: 'ai-visibility',
      impact: 'high',
      kind: 'gap',
      problem: 'x',
      whatToDo: 'y',
      status: 'pending',
    })).toBe(false);
  });

  it('keeps site readiness gaps', () => {
    expect(isSiteGapFinding({
      id: 'missing-h1',
      dimensionId: 'site-readiness',
      impact: 'high',
      kind: 'gap',
      problem: 'x',
      whatToDo: 'y',
      status: 'pending',
    })).toBe(true);
  });

  it('excludes pass findings', () => {
    expect(isSiteGapFinding({
      id: 'title',
      dimensionId: 'site-readiness',
      impact: 'low',
      kind: 'pass',
      problem: 'x',
      whatToDo: 'y',
      status: 'pending',
    })).toBe(false);
  });

  it('treats missing kind as gap for older audits', () => {
    expect(isSiteGapFinding({
      id: 'missing-h1',
      dimensionId: 'site-readiness',
      impact: 'high',
      problem: 'x',
      whatToDo: 'y',
      status: 'pending',
    } as never)).toBe(true);
  });
});

describe('isPassFinding', () => {
  it('keeps only pass findings', () => {
    expect(isPassFinding({
      id: 'title',
      dimensionId: 'site-readiness',
      impact: 'low',
      kind: 'pass',
      problem: 'x',
      whatToDo: 'y',
      status: 'pending',
    })).toBe(true);
    expect(isPassFinding({
      id: 'missing-h1',
      dimensionId: 'site-readiness',
      impact: 'high',
      kind: 'gap',
      problem: 'x',
      whatToDo: 'y',
      status: 'pending',
    })).toBe(false);
  });
});
