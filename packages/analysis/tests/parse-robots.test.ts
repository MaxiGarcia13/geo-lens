import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { parseRobots } from '../src/crawl/parse-robots.js';

const fixture = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), 'fixtures/sample-robots.txt'),
  'utf8',
);

describe('parseRobots', () => {
  it('detects AI bot blocks, wildcard policy, and sitemaps', () => {
    const parsed = parseRobots(fixture);

    expect(parsed.sitemaps).toEqual(['https://example.com/sitemap.xml']);
    expect(parsed.wildcardDisallowAll).toBe(false);

    const gptBot = parsed.aiBots.find((bot) => bot.userAgent === 'GPTBot');
    const claudeBot = parsed.aiBots.find((bot) => bot.userAgent === 'ClaudeBot');
    const perplexity = parsed.aiBots.find((bot) => bot.userAgent === 'PerplexityBot');

    expect(gptBot).toEqual({
      userAgent: 'GPTBot',
      hasExplicitRules: true,
      disallowAll: true,
    });
    expect(claudeBot).toEqual({
      userAgent: 'ClaudeBot',
      hasExplicitRules: true,
      disallowAll: true,
    });
    expect(perplexity).toEqual({
      userAgent: 'PerplexityBot',
      hasExplicitRules: false,
      disallowAll: false,
    });
  });

  it('treats wildcard Disallow: / as blocking unspecified bots', () => {
    const parsed = parseRobots('User-agent: *\nDisallow: /\n');

    expect(parsed.wildcardDisallowAll).toBe(true);
    expect(
      parsed.aiBots.every((bot) => !bot.hasExplicitRules && bot.disallowAll),
    ).toBe(true);
  });
});
