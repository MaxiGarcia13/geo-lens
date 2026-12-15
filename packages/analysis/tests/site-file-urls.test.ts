import { describe, expect, it } from 'vitest';
import {
  llmsTxtUrl,
  robotsTxtUrl,
  siteOriginUrl,
} from '../src/crawl/site-file-urls.js';

describe('site file URLs', () => {
  it('resolves robots and llms paths from the page origin', () => {
    expect(siteOriginUrl('https://example.com/path/page?x=1')).toBe(
      'https://example.com',
    );
    expect(robotsTxtUrl('https://example.com/path/page')).toBe(
      'https://example.com/robots.txt',
    );
    expect(llmsTxtUrl('https://example.com/path/page')).toBe(
      'https://example.com/llms.txt',
    );
  });
});
