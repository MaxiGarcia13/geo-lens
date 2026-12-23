import { describe, expect, it } from 'vitest';
import { parsePageBrief } from '../src/llm-probe/parse-page-brief.js';

const VALID_BRIEF = {
  category: 'analytics software for online shops',
  whatItIs: 'Acme sells analytics dashboards for small online shops.',
  audience: 'small e-commerce teams',
  offerings: ['Dashboards', 'Alerts', '', 42],
  location: null,
  keyClaims: ['Setup in 5 minutes'],
  answerableQuestions: ['What does Acme do?'],
  missingInfo: ['Pricing', 'Service area'],
  positioningMatch: 'partial',
  positioningGap: 'The page does not mention enterprise customers.',
};

describe('parsePageBrief', () => {
  it('parses a valid JSON answer and drops invalid list items', () => {
    const brief = parsePageBrief(JSON.stringify(VALID_BRIEF), 'OpenAI');

    expect(brief).toEqual({
      providerLabel: 'OpenAI',
      category: 'analytics software for online shops',
      whatItIs: 'Acme sells analytics dashboards for small online shops.',
      audience: 'small e-commerce teams',
      offerings: ['Dashboards', 'Alerts'],
      location: null,
      keyClaims: ['Setup in 5 minutes'],
      answerableQuestions: ['What does Acme do?'],
      missingInfo: ['Pricing', 'Service area'],
      positioningMatch: 'partial',
      positioningGap: 'The page does not mention enterprise customers.',
    });
  });

  it('reads JSON wrapped in a fenced block and prose', () => {
    const answer = `Here is the brief:\n\`\`\`json\n${JSON.stringify(VALID_BRIEF)}\n\`\`\``;

    expect(parsePageBrief(answer, 'Groq')?.category).toBe('analytics software for online shops');
  });

  it('returns null for malformed or incomplete answers', () => {
    expect(parsePageBrief('I cannot help with that.', 'OpenAI')).toBeNull();
    expect(parsePageBrief('{"category": "x", ', 'OpenAI')).toBeNull();
    expect(parsePageBrief(JSON.stringify({ category: 'x' }), 'OpenAI')).toBeNull();
  });

  it('ignores unknown positioning values', () => {
    const brief = parsePageBrief(
      JSON.stringify({ ...VALID_BRIEF, positioningMatch: 'maybe' }),
      'OpenAI',
    );

    expect(brief?.positioningMatch).toBeNull();
  });
});
