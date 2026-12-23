import type { ResponseLanguage } from './types.js';

export interface PageBriefPromptInput {
  url: string;
  title: string | null;
  metaDescription: string | null;
  pageText: string;
  positioning?: string;
  language: ResponseLanguage;
}

const LANGUAGE_NAMES: Record<ResponseLanguage, string> = {
  en: 'English',
  es: 'Spanish',
};

export function buildPageBriefPrompt(input: PageBriefPromptInput): string {
  const positioning = input.positioning?.trim();
  const positioningInstruction = positioning
    ? `The owner wants the business to be seen as: "${positioning}". Set "positioningMatch" to "match", "partial", or "mismatch" based only on the page content, and explain any difference in "positioningGap" (null when it matches).`
    : 'No intended positioning was provided. Set "positioningMatch" and "positioningGap" to null.';

  return [
    'You are reviewing a web page the way an AI assistant would before citing it in an answer.',
    'Use only the page content below. Do not use outside knowledge about the business.',
    `Write every string value in ${LANGUAGE_NAMES[input.language]}.`,
    '',
    'Respond with a single JSON object and nothing else, using exactly these keys:',
    '{',
    '  "category": short market category a buyer would search for (e.g. "accounting software for freelancers"),',
    '  "whatItIs": one sentence describing what the business or page offers,',
    '  "audience": who it is for, in a short phrase,',
    '  "offerings": up to 5 products or services,',
    '  "location": where it operates, or null if the page does not say,',
    '  "keyClaims": up to 5 claims or differentiators stated on the page,',
    '  "answerableQuestions": up to 5 buyer questions this page answers clearly,',
    '  "missingInfo": up to 5 facts a buyer would expect but the page does not state (e.g. pricing, service area, contact),',
    '  "positioningMatch": "match" | "partial" | "mismatch" | null,',
    '  "positioningGap": string | null',
    '}',
    positioningInstruction,
    '',
    `URL: ${input.url}`,
    `Title: ${input.title ?? '(none)'}`,
    `Meta description: ${input.metaDescription ?? '(none)'}`,
    'Page text:',
    '"""',
    input.pageText || '(no visible text)',
    '"""',
  ].join('\n');
}
