export type AiAppId = 'chatgpt' | 'perplexity' | 'claude' | 'google-ai-mode';

export interface AiAppLink {
  id: AiAppId;
  label: string;
  url: string;
}

const AI_APPS: ReadonlyArray<{ id: AiAppId; label: string; buildUrl: (query: string) => string }> = [
  {
    id: 'chatgpt',
    label: 'ChatGPT',
    buildUrl: (query) => `https://chatgpt.com/?q=${query}`,
  },
  {
    id: 'perplexity',
    label: 'Perplexity',
    buildUrl: (query) => `https://www.perplexity.ai/search?q=${query}`,
  },
  {
    id: 'claude',
    label: 'Claude',
    buildUrl: (query) => `https://claude.ai/new?q=${query}`,
  },
  // udm=50 opens Google AI Mode instead of classic results.
  {
    id: 'google-ai-mode',
    label: 'Google AI Mode',
    buildUrl: (query) => `https://www.google.com/search?udm=50&q=${query}`,
  },
];

export function aiAppLinks(prompt: string): AiAppLink[] {
  const query = encodeURIComponent(prompt);
  return AI_APPS.map((app) => ({
    id: app.id,
    label: app.label,
    url: app.buildUrl(query),
  }));
}
