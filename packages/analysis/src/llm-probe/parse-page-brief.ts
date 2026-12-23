import type { PageBrief, PositioningMatch } from '@geo-lens/shared';
import { POSITIONING_MATCHES } from '@geo-lens/shared';

const MAX_LIST_ITEMS = 5;

export function parsePageBrief(answer: string, providerLabel: string): PageBrief | null {
  const parsed = parseJsonObject(answer);
  if (!parsed) {
    return null;
  }

  const category = readString(parsed.category);
  const whatItIs = readString(parsed.whatItIs);
  if (!category || !whatItIs) {
    return null;
  }

  return {
    providerLabel,
    category,
    whatItIs,
    audience: readString(parsed.audience) ?? '',
    offerings: readStringList(parsed.offerings),
    location: readString(parsed.location),
    keyClaims: readStringList(parsed.keyClaims),
    answerableQuestions: readStringList(parsed.answerableQuestions),
    missingInfo: readStringList(parsed.missingInfo),
    positioningMatch: readPositioningMatch(parsed.positioningMatch),
    positioningGap: readString(parsed.positioningGap),
  };
}

// Models often wrap JSON in prose or ```json fences; take the outermost object.
function parseJsonObject(answer: string): Record<string, unknown> | null {
  const start = answer.indexOf('{');
  const end = answer.lastIndexOf('}');
  if (start === -1 || end <= start) {
    return null;
  }

  try {
    const value: unknown = JSON.parse(answer.slice(start, end + 1));
    return typeof value === 'object' && value !== null && !Array.isArray(value)
      ? value as Record<string, unknown>
      : null;
  } catch {
    return null;
  }
}

function readString(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed.toLowerCase() !== 'null'
    ? trimmed
    : null;
}

function readStringList(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .map(readString)
    .filter((item): item is string => item != null)
    .slice(0, MAX_LIST_ITEMS);
}

function readPositioningMatch(value: unknown): PositioningMatch | null {
  return POSITIONING_MATCHES.find((match) => match === value) ?? null;
}
