import { describe, expect, it } from 'vitest';
import {
  buildCategoryPrompts,
  MAX_CATEGORY_PROMPTS,
} from '../src/llm-probe/build-category-prompts.js';

describe('buildCategoryPrompts', () => {
  it('builds prompts without the brand name or URL', () => {
    const prompts = buildCategoryPrompts({
      category: 'analytics software',
      audience: 'online shops',
      region: 'Spain',
    });

    expect(prompts).toHaveLength(MAX_CATEGORY_PROMPTS);
    expect(prompts[0]).toContain('best analytics software for online shops in Spain');
    for (const prompt of prompts) {
      expect(prompt).not.toMatch(/acme|https?:\/\//i);
    }
  });

  it('asks for alternatives to the first competitor when provided', () => {
    const prompts = buildCategoryPrompts({
      category: 'analytics software',
      competitors: ['  ', 'Mixpanel', 'Amplitude'],
    });

    expect(prompts[2]).toContain('alternatives to Mixpanel');
  });

  it('writes Spanish prompts when requested', () => {
    const prompts = buildCategoryPrompts({
      category: 'software de analítica',
      region: 'España',
      language: 'es',
    });

    expect(prompts[0]).toContain('mejores software de analítica en España');
  });

  it('returns no prompts without a category', () => {
    expect(buildCategoryPrompts({ category: '   ' })).toEqual([]);
  });
});
