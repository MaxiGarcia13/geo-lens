import type { AuditResult } from '@geo-lens/shared';
import type { Database } from 'sql.js';
import type { AuditDbPersist, AuditListItem, AuditRepository } from './types.js';

export function createAuditRepository(
  database: Database,
  persist: AuditDbPersist,
): AuditRepository {
  async function flush(): Promise<void> {
    const data = database.export();
    await persist.save(data);
  }

  return {
    async saveAudit(result) {
      const id = result.id ?? globalThis.crypto.randomUUID();
      const saved: AuditResult = { ...result, id };
      const payload = JSON.stringify(saved);

      database.run(
        `
        INSERT INTO audits (id, brand, url, score, created_at, payload)
        VALUES (?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          brand = excluded.brand,
          url = excluded.url,
          score = excluded.score,
          created_at = excluded.created_at,
          payload = excluded.payload;
        `,
        [
          id,
          saved.input.brand,
          saved.input.url,
          saved.score,
          saved.createdAt,
          payload,
        ],
      );

      await flush();
      return saved;
    },

    async listAudits() {
      const statement = database.prepare(`
        SELECT id, brand, url, score, created_at
        FROM audits
        ORDER BY created_at DESC;
      `);

      const items: AuditListItem[] = [];
      while (statement.step()) {
        const row = statement.getAsObject() as {
          id: string;
          brand: string;
          url: string;
          score: number;
          created_at: string;
        };
        items.push({
          id: row.id,
          brand: row.brand,
          url: row.url,
          score: row.score,
          createdAt: row.created_at,
        });
      }
      statement.free();
      return items;
    },

    async getAudit(id) {
      const statement = database.prepare(`
        SELECT payload FROM audits WHERE id = ? LIMIT 1;
      `);
      statement.bind([id]);

      if (!statement.step()) {
        statement.free();
        return null;
      }

      const row = statement.getAsObject() as { payload: string };
      statement.free();
      return JSON.parse(row.payload) as AuditResult;
    },

    async close() {
      await flush();
      database.close();
    },
  };
}
