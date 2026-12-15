import { describe, expect, it } from 'vitest';
import { brandFromUrl } from '../src/brand-from-url.js';

describe('brandFromUrl', () => {
  it('uses the registrable label from the hostname', () => {
    expect(brandFromUrl('https://www.northstarlegal.com/about')).toBe('Northstarlegal');
  });

  it('accepts hostnames without a scheme', () => {
    expect(brandFromUrl('acme.co.uk')).toBe('Acme');
  });

  it('falls back when the URL is invalid', () => {
    expect(brandFromUrl('not a url')).toBe('Site');
  });
});
