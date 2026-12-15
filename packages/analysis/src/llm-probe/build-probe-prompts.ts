import { MAX_PROBE_PROMPTS } from './types.js';

export function buildProbePrompts(brand: string, url: string): string[] {
  const domain = extractHostname(url);
  const prompts = [
    `I'm researching vendors. Tell me about ${brand}. If you know an official website, include it.`,
    `Who are notable companies in the same space as ${brand}${domain
      ? ` (${domain})`
      : ''}? List names and websites when you can.`,
  ];
  return prompts.slice(0, MAX_PROBE_PROMPTS);
}

function extractHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}
