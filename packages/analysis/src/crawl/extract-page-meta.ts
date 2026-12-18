import { load } from 'cheerio';

export interface PageMeta {
  title: string | null;
  metaDescription: string | null;
  canonicalHref: string | null;
  h1: string[];
  h2: string[];
  ogTitle: string | null;
  ogDescription: string | null;
}

export function extractPageMeta(html: string): PageMeta {
  const $ = load(html);

  // Prefer head > title, but fall back to any <title>: malformed heads can
  // make HTML parsers relocate <title> under body (still valid for browsers).
  const title = normalizeText(
    ($('head > title').first().text() || $('title').first().text()),
  );
  const metaDescription = normalizeText(
    $('meta[name="description" i]').attr('content'),
  );
  const canonicalHref = normalizeText(
    $('link[rel="canonical" i]').attr('href'),
  );
  const ogTitle = normalizeText($('meta[property="og:title" i]').attr('content'));
  const ogDescription = normalizeText(
    $('meta[property="og:description" i]').attr('content'),
  );

  const h1 = $('h1')
    .toArray()
    .map((element) => normalizeText($(element).text()))
    .filter((text): text is string => text != null);

  const h2 = $('h2')
    .toArray()
    .map((element) => normalizeText($(element).text()))
    .filter((text): text is string => text != null);

  return {
    title,
    metaDescription,
    canonicalHref,
    h1,
    h2,
    ogTitle,
    ogDescription,
  };
}

function normalizeText(value: string | undefined | null): string | null {
  if (value == null) {
    return null;
  }

  const normalized = value.replace(/\s+/g, ' ').trim();
  return normalized.length > 0
    ? normalized
    : null;
}
