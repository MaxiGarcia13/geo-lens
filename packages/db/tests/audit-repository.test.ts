import { describe, expect, it } from 'vitest';
import { openMemoryAuditDb } from '../src/open-audit-db.js';

describe('audit repository', () => {
  it('saves, lists, and loads audits', async () => {
    const db = await openMemoryAuditDb();

    const saved = await db.saveAudit({
      input: {
        brand: 'Acme',
        url: 'https://example.com/',
        includeAiVisibility: false,
      },
      score: 84,
      verdict: 'Strong site readiness for AI citation',
      dimensions: [
        { id: 'site-readiness', score: 84 },
      ],
      findings: [],
      createdAt: '2026-04-15T12:00:00.000Z',
    });

    expect(saved.id).toBeTruthy();

    const listed = await db.listAudits();
    expect(listed).toHaveLength(1);
    expect(listed[0]).toMatchObject({
      id: saved.id,
      brand: 'Acme',
      url: 'https://example.com/',
      score: 84,
      createdAt: '2026-04-15T12:00:00.000Z',
    });

    const loaded = await db.getAudit(saved.id!);
    expect(loaded).toEqual(saved);

    await db.close();
  });
});
