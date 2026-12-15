import { describe, expect, it } from 'vitest';
import { hasAnyApiKey } from '../src/llm-probe/has-any-api-key.js';

describe('hasAnyApiKey', () => {
  it('returns false for missing or blank credentials', () => {
    expect(hasAnyApiKey(undefined)).toBe(false);
    expect(hasAnyApiKey({})).toBe(false);
    expect(hasAnyApiKey({ openaiApiKey: '   ' })).toBe(false);
  });

  it('returns true when any supported provider key is set', () => {
    expect(hasAnyApiKey({ geminiApiKey: 'AIza' })).toBe(true);
    expect(hasAnyApiKey({ grokApiKey: 'xai' })).toBe(true);
    expect(hasAnyApiKey({ groqApiKey: 'gsk' })).toBe(true);
    expect(hasAnyApiKey({ openRouterApiKey: 'sk-or' })).toBe(true);
    expect(hasAnyApiKey({ openaiApiKey: 'sk' })).toBe(true);
  });
});
