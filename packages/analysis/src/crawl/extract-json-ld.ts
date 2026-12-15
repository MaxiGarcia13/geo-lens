import { load } from 'cheerio';

export interface JsonLdBlock {
  types: string[];
  raw: unknown;
  parseError: string | null;
}

export interface JsonLdSignal {
  blockCount: number;
  types: string[];
  blocks: JsonLdBlock[];
}

export function extractJsonLd(html: string): JsonLdSignal {
  const $ = load(html);
  const blocks: JsonLdBlock[] = [];

  $('script[type="application/ld+json" i]').each((_, element) => {
    const text = $(element).html()?.trim() ?? '';
    if (text.length === 0) {
      return;
    }

    try {
      const raw: unknown = JSON.parse(text);
      blocks.push({
        types: collectTypes(raw),
        raw,
        parseError: null,
      });
    } catch (error) {
      blocks.push({
        types: [],
        raw: null,
        parseError: error instanceof Error
          ? error.message
          : 'Invalid JSON-LD',
      });
    }
  });

  const types = [
    ...new Set(blocks.flatMap((block) => block.types)),
  ];

  return {
    blockCount: blocks.length,
    types,
    blocks,
  };
}

function collectTypes(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item) => collectTypes(item));
  }

  if (value == null || typeof value !== 'object') {
    return [];
  }

  const record = value as Record<string, unknown>;
  const types: string[] = [];

  if ('@graph' in record) {
    types.push(...collectTypes(record['@graph']));
  }

  const typeValue = record['@type'];
  if (typeof typeValue === 'string' && typeValue.length > 0) {
    types.push(typeValue);
  } else if (Array.isArray(typeValue)) {
    for (const entry of typeValue) {
      if (typeof entry === 'string' && entry.length > 0) {
        types.push(entry);
      }
    }
  }

  return types;
}
