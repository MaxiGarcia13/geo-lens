import { describe, expect, it } from 'vitest';
import { aiAppLinks } from '../src/utils/ai-app-links.js';

describe('aiAppLinks', () => {
  it('encodes the prompt into each AI app URL', () => {
    const links = aiAppLinks('Best CRM & tools in España?');

    expect(links.map((link) => link.id)).toEqual([
      'chatgpt',
      'perplexity',
      'claude',
      'google-ai-mode',
    ]);
    for (const link of links) {
      expect(link.url).toContain('Best%20CRM%20%26%20tools%20in%20Espa%C3%B1a%3F');
    }
    expect(links[3]?.url).toContain('udm=50');
  });
});
