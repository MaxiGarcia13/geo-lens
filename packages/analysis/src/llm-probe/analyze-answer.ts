export function brandIsMentioned(answer: string, brand: string): boolean {
  const normalizedAnswer = normalizeText(answer);
  const normalizedBrand = normalizeText(brand);
  if (normalizedBrand.length === 0) {
    return false;
  }
  return normalizedAnswer.includes(normalizedBrand);
}

export function domainIsCited(answer: string, url: string): boolean {
  const host = hostnameFromUrl(url);
  if (host.length === 0) {
    return false;
  }

  const lowerAnswer = answer.toLowerCase();
  if (lowerAnswer.includes(host.toLowerCase())) {
    return true;
  }

  const bare = host.replace(/^www\./i, '').toLowerCase();
  return lowerAnswer.includes(bare);
}

export function answerSnippet(answer: string): string {
  return answer.trim();
}

function hostnameFromUrl(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

function normalizeText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/\s+/g, ' ');
}
