import { describe, expect, it } from 'vitest';
import { buildProbePrompts } from '../src/llm-probe/build-probe-prompts.js';

describe('buildProbePrompts', () => {
  it('asks about the brand without planting a website URL', () => {
    const prompts = buildProbePrompts('Universidad Europea del Atlantico');

    expect(prompts).toHaveLength(2);
    expect(prompts[0]).toContain('Universidad Europea del Atlantico');
    expect(prompts[0]).not.toMatch(/uneatlantico|https?:\/\//i);
    expect(prompts[1]).not.toMatch(/uneatlantico|https?:\/\//i);
  });

  it('disambiguates with an optional region', () => {
    const prompts = buildProbePrompts(
      'Universidad Europea del Atlantico',
      'Spain',
    );

    expect(prompts[0]).toContain('Universidad Europea del Atlantico in Spain');
    expect(prompts[1]).toContain('Universidad Europea del Atlantico in Spain');
    expect(prompts[0]).not.toMatch(/uneatlantico|https?:\/\//i);
  });
});
