import { describe, expect, it } from 'vitest';
import {
  auditActionPlanPath,
  auditAnalyzingPath,
  auditHomePath,
  auditResultPath,
  parseAuditIdFromPath,
} from '../src/utils/audit-paths.js';

describe('audit paths', () => {
  it('builds stable audit urls', () => {
    expect(auditHomePath()).toBe('/audit');
    expect(auditAnalyzingPath()).toBe('/audit/analyzing');
    expect(auditResultPath('abc')).toBe('/audit/abc/result');
    expect(auditActionPlanPath('abc')).toBe('/audit/abc/action-plan');
  });

  it('parses audit ids from result and action plan paths', () => {
    expect(parseAuditIdFromPath('/audit/abc/result')).toBe('abc');
    expect(parseAuditIdFromPath('/audit/abc/action-plan')).toBe('abc');
    expect(parseAuditIdFromPath('/audit/analyzing')).toBeNull();
    expect(parseAuditIdFromPath('/audit')).toBeNull();
  });
});
