import { FetchHtmlError } from '@geo-lens/analysis';
import { describe, expect, it } from 'vitest';
import { classifyAuditError } from '../src/utils/classify-audit-error.js';

describe('classifyAuditError', () => {
  it('maps invalid URLs', () => {
    expect(classifyAuditError(new Error('Audit URL is invalid'))).toEqual({
      code: 'invalid-url',
    });
  });

  it('maps timeouts, HTTP errors, and non-HTML pages', () => {
    expect(classifyAuditError(
      new FetchHtmlError('Timed out after 15000ms', 'https://example.com/'),
    )).toEqual({ code: 'timeout' });

    expect(classifyAuditError(
      new FetchHtmlError('Failed to fetch HTML (404)', 'https://example.com/', 404),
    )).toEqual({ code: 'http', status: 404 });

    expect(classifyAuditError(
      new FetchHtmlError(
        'Expected HTML content type, got application/json',
        'https://example.com/',
        200,
      ),
    )).toEqual({ code: 'not-html' });
  });

  it('maps connection failures, including TLS resets', () => {
    expect(classifyAuditError(
      new FetchHtmlError(
        'error sending request for url (https://federacioncantabradepadel.com/)',
        'https://federacioncantabradepadel.com/',
      ),
    )).toEqual({ code: 'unreachable' });
  });
});
