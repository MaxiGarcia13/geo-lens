import { describe, expect, it } from 'vitest';
import { formatRelativeTime } from '../src/utils/format-relative-time.js';

describe('formatRelativeTime', () => {
  const nowMs = Date.parse('2026-12-15T15:00:00.000Z');

  it('formats minutes ago', () => {
    expect(formatRelativeTime('2026-12-15T14:45:00.000Z', 'en', nowMs)).toMatch(/15 minutes ago/i);
  });

  it('formats hours ago', () => {
    expect(formatRelativeTime('2026-12-15T13:00:00.000Z', 'en', nowMs)).toMatch(/2 hours ago/i);
  });

  it('returns empty string for invalid timestamps', () => {
    expect(formatRelativeTime('not-a-date', 'en', nowMs)).toBe('');
  });
});
