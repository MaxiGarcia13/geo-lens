import { describe, expect, it } from 'vitest';
import { classifyFetchAuditError } from '../src/utils/classify-fetch-audit-error.js';

function fetchHtmlError(message: string, status: number | null = null): Error & { status: number | null } {
  const error = new Error(message) as Error & { status: number | null };
  error.name = 'FetchHtmlError';
  error.status = status;
  return error;
}

describe('classifyFetchAuditError', () => {
  it('maps invalid URLs', () => {
    expect(classifyFetchAuditError(new Error('Audit URL is invalid'))).toEqual({
      code: 'invalid-url',
    });
  });

  it('maps timeouts, HTTP errors, and non-HTML pages', () => {
    expect(classifyFetchAuditError(
      fetchHtmlError('Timed out after 15000ms'),
    )).toEqual({ code: 'timeout' });

    expect(classifyFetchAuditError(
      fetchHtmlError('Failed to fetch HTML (404)', 404),
    )).toEqual({ code: 'http', status: 404 });

    expect(classifyFetchAuditError(
      fetchHtmlError('Expected HTML content type, got application/json', 200),
    )).toEqual({ code: 'not-html' });
  });

  it('maps connection failures, including TLS resets', () => {
    expect(classifyFetchAuditError(
      fetchHtmlError('error sending request for url (https://federacioncantabradepadel.com/)'),
    )).toEqual({ code: 'unreachable' });
  });
});
