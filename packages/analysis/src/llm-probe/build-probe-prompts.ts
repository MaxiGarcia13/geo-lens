export const MAX_PROBE_PROMPTS = 2;

export function buildProbePrompts(brand: string, region?: string): string[] {
  const subject = formatProbeSubject(brand, region);

  const prompts = [
    `I'm researching organizations. Tell me about ${subject}. If you know an official website, include it.`,
    `Who are notable organizations in the same space as ${subject}? List names and websites when you can.`,
  ];
  return prompts.slice(0, MAX_PROBE_PROMPTS);
}

function formatProbeSubject(brand: string, region?: string): string {
  const trimmedBrand = brand.trim();
  const trimmedRegion = region?.trim();
  if (!trimmedRegion) {
    return trimmedBrand;
  }
  return `${trimmedBrand} in ${trimmedRegion}`;
}
