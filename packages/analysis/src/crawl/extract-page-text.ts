import { load } from 'cheerio';

export const MAX_PAGE_TEXT_CHARS = 12_000;

const NON_CONTENT_SELECTOR = 'script, style, noscript, svg, template, iframe, canvas';
const BLOCK_SELECTOR = [
  'address',
  'article',
  'aside',
  'blockquote',
  'br',
  'dd',
  'div',
  'dl',
  'dt',
  'figcaption',
  'footer',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'header',
  'li',
  'main',
  'nav',
  'p',
  'section',
  'td',
  'th',
  'tr',
].join(', ');

// Reads raw HTML only: AI crawlers that do not execute JavaScript see the same text.
export function extractPageText(html: string, maxChars = MAX_PAGE_TEXT_CHARS): string {
  const $ = load(html);
  $(NON_CONTENT_SELECTOR).remove();
  $(BLOCK_SELECTOR).append(' ');

  // cheerio wraps fragments in html/body, so body always exists.
  const text = $('body').text().replace(/\s+/g, ' ').trim();

  if (text.length <= maxChars) {
    return text;
  }
  return text.slice(0, maxChars).trimEnd();
}
