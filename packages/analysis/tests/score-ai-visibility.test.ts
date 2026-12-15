import { describe, expect, it } from 'vitest';
import { scoreAiVisibility } from '../src/llm-probe/score-ai-visibility.js';

describe('scoreAiVisibility', () => {
  it('scores mention and citation rates', () => {
    const result = scoreAiVisibility([
      {
        providerLabel: 'OpenAI',
        prompt: 'Tell me about Acme',
        answerSnippet: 'Acme at acme.example is useful.',
        brandMentioned: true,
        domainCited: true,
      },
      {
        providerLabel: 'OpenAI',
        prompt: 'Alternatives',
        answerSnippet: 'Other options exist.',
        brandMentioned: false,
        domainCited: false,
      },
    ]);

    expect(result.score).toBe(50);
    expect(result.findings).toHaveLength(0);
  });

  it('adds a high-impact finding when the brand is never mentioned', () => {
    const result = scoreAiVisibility([
      {
        providerLabel: 'OpenAI',
        prompt: 'Tell me about Acme',
        answerSnippet: 'No relevant vendors.',
        brandMentioned: false,
        domainCited: false,
      },
    ]);

    expect(result.score).toBe(0);
    expect(result.findings.some((finding) => finding.id === 'brand-not-mentioned')).toBe(true);
  });
});
