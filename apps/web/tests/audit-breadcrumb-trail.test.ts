import { describe, expect, it } from 'vitest';
import { en } from '../src/i18n/en.js';
import { auditBreadcrumbTrail } from '../src/utils/audit-breadcrumb-trail.js';

describe('auditBreadcrumbTrail', () => {
  it('returns no crumbs on audit home', () => {
    expect(auditBreadcrumbTrail('/en/audit', 'en', en.audit)).toEqual([]);
  });

  it('links the action plan back through the result', () => {
    expect(auditBreadcrumbTrail('/en/audit/abc123/plan', 'en', en.audit)).toEqual([
      { label: 'New audit', href: '/en/audit' },
      { label: 'Result', href: '/en/audit/abc123' },
      { label: 'Action plan' },
    ]);
  });

  it('keeps history and guide as current pages', () => {
    expect(auditBreadcrumbTrail('/es/history', 'es', en.audit)).toEqual([
      { label: 'History' },
    ]);
    expect(auditBreadcrumbTrail('/en/guide', 'en', en.audit)).toEqual([
      { label: 'How scores work' },
    ]);
  });
});
