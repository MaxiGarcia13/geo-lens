import type { ChatCompletionClient } from '../src/llm-probe/types.js';
import { describe, expect, it, vi } from 'vitest';
import { runPageBrief } from '../src/llm-probe/run-page-brief.js';

const BRIEF_JSON = JSON.stringify({
  category: 'analytics software',
  whatItIs: 'Analytics dashboards.',
  audience: 'online shops',
  offerings: [],
  location: null,
  keyClaims: [],
  answerableQuestions: [],
  missingInfo: [],
  positioningMatch: null,
  positioningGap: null,
});

const PROMPT_INPUT = {
  url: 'https://acme.example/',
  title: 'Acme',
  metaDescription: null,
  pageText: 'Acme analytics for shops.',
  language: 'en' as const,
};

describe('runPageBrief', () => {
  it('falls back to the next provider when the first fails or returns junk', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const clients: ChatCompletionClient[] = [
      {
        providerLabel: 'OpenAI',
        complete: async () => {
          throw new Error('down');
        },
      },
      {
        providerLabel: 'Gemini',
        complete: async () => 'not json',
      },
      {
        providerLabel: 'Groq',
        complete: async () => BRIEF_JSON,
      },
    ];

    const brief = await runPageBrief(clients, PROMPT_INPUT);

    expect(brief?.providerLabel).toBe('Groq');
  });

  it('includes positioning and page text in the prompt', async () => {
    const prompts: string[] = [];
    const complete = async (prompt: string) => {
      prompts.push(prompt);
      return BRIEF_JSON;
    };

    await runPageBrief(
      [
        { providerLabel: 'OpenAI', complete },
      ],
      { ...PROMPT_INPUT, positioning: 'Enterprise analytics', language: 'es' },
    );

    const prompt = prompts[0];
    expect(prompt).toContain('Enterprise analytics');
    expect(prompt).toContain('Acme analytics for shops.');
    expect(prompt).toContain('Spanish');
  });
});
