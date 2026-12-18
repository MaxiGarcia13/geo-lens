import { scoreBandFromScore } from '@geo-lens/shared';
import { describe, expect, it } from 'vitest';
import { AI_BOT_USER_AGENTS } from '../src/crawl/parse-robots.js';
import { scoreSiteReadiness } from '../src/score/score-site-readiness.js';
import { siteReadinessVerdict } from '../src/score/verdict.js';
import {
  strongSiteReadinessInput,
  weakSiteReadinessInput,
} from './site-readiness-fixture.js';

describe('scoreSiteReadiness', () => {
  it('scores a strong page near 100 with pass findings', () => {
    const result = scoreSiteReadiness(strongSiteReadinessInput());

    expect(result.score).toBe(100);
    expect(result.dimension).toEqual({ id: 'site-readiness', score: 100 });
    expect(result.findings.length).toBeGreaterThan(0);
    expect(result.findings.every((finding) => finding.kind === 'pass')).toBe(true);
    expect(result.findings.some((finding) => finding.id === 'title')).toBe(true);
    expect(result.verdict).toBe(siteReadinessVerdict(100));
    expect(scoreBandFromScore(result.score)).toBe('good');
  });

  it('scores a weak page low and returns impact-sorted gap findings', () => {
    const result = scoreSiteReadiness(weakSiteReadinessInput());
    const gaps = result.findings.filter((finding) => finding.kind === 'gap');

    expect(result.score).toBeLessThan(40);
    expect(scoreBandFromScore(result.score)).toBe('bad');
    expect(gaps.length).toBeGreaterThan(0);
    expect(result.findings.every((finding) => finding.dimensionId === 'site-readiness')).toBe(
      true,
    );
    expect(result.findings.every((finding) => finding.status === 'pending')).toBe(true);

    const impacts = gaps.map((finding) => finding.impact);
    const rank = { high: 0, medium: 1, low: 2 } as const;
    const sorted = [...impacts].sort((left, right) => rank[left] - rank[right]);
    expect(impacts).toEqual(sorted);
    expect(gaps.some((finding) => finding.id === 'missing-title')).toBe(true);
    expect(gaps.some((finding) => finding.id === 'missing-llms-txt')).toBe(true);
  });

  it('does not double-count missing robots.txt as an AI-bot gap', () => {
    const input = strongSiteReadinessInput();
    input.signals.robots = {
      url: 'https://example.com/robots.txt',
      present: false,
      status: 404,
      error: 'HTTP 404',
      parsed: null,
    };

    const result = scoreSiteReadiness(input);
    const gaps = result.findings.filter((finding) => finding.kind === 'gap');

    expect(gaps.map((finding) => finding.id)).toEqual(['missing-robots-txt']);
    expect(gaps.some((finding) => finding.id === 'ai-bots-unknown')).toBe(false);
    expect(result.score).toBe(90);
  });

  it('flags blocked AI crawlers as high impact', () => {
    const input = strongSiteReadinessInput();
    input.signals.robots.parsed = {
      sitemaps: [],
      wildcardDisallowAll: false,
      aiBots: AI_BOT_USER_AGENTS.map((userAgent) => ({
        userAgent,
        hasExplicitRules: ['GPTBot', 'ClaudeBot', 'Google-Extended'].includes(userAgent),
        disallowAll: ['GPTBot', 'ClaudeBot', 'Google-Extended'].includes(userAgent),
      })),
    };

    const result = scoreSiteReadiness(input);
    const finding = result.findings.find((item) => item.id === 'ai-bots-blocked');

    expect(finding?.impact).toBe('high');
    expect(result.score).toBeLessThan(100);
  });
});

describe('siteReadinessVerdict', () => {
  it('maps score bands to plain-English verdicts', () => {
    expect(siteReadinessVerdict(85)).toContain('Strong');
    expect(siteReadinessVerdict(55)).toContain('needs work');
    expect(siteReadinessVerdict(20)).toContain('blocked');
  });
});
