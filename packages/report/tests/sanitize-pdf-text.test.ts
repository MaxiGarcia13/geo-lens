import { describe, expect, it } from 'vitest';
import { sanitizePdfText } from '../src/sanitize-pdf-text.js';

describe('sanitizePdfText', () => {
  it('keeps Spanish accents and Latin punctuation', () => {
    expect(sanitizePdfText('Informe de auditoría — Preparación')).toBe(
      'Informe de auditoría - Preparación',
    );
  });

  it('replaces unsupported symbols', () => {
    expect(sanitizePdfText('Go → next ✓ done 中文')).toBe('Go -> next  done ??');
  });
});
