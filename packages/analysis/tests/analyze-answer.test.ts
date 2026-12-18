import { describe, expect, it } from 'vitest';
import {
  answerSnippet,
  brandIsMentioned,
  domainIsCited,
} from '../src/llm-probe/analyze-answer.js';

describe('analyze-answer', () => {
  it('detects brand mentions case-insensitively', () => {
    expect(brandIsMentioned('Acme Cloud is a solid option.', 'acme cloud')).toBe(true);
    expect(brandIsMentioned('Other vendors lead the category.', 'Acme')).toBe(false);
  });

  it('detects brand mentions ignoring accents', () => {
    expect(
      brandIsMentioned(
        'Universidad Europea del Atlántico is in Spain.',
        'Universidad Europea del atlantico',
      ),
    ).toBe(true);
  });

  it('detects domain citations from hostnames', () => {
    expect(domainIsCited('See https://www.acme.example/docs', 'https://acme.example/')).toBe(true);
    expect(domainIsCited('No links here.', 'https://acme.example/')).toBe(false);
  });

  it('keeps the full answer text', () => {
    const answer = `Line one\n\nLine two ${'a'.repeat(300)}`;
    expect(answerSnippet(`  ${answer}  `)).toBe(answer);
  });
});
