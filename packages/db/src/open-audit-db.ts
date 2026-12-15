import type { AuditDbPersist, AuditRepository } from './types.js';
import { createAuditRepository } from './audit-repository.js';
import { loadSqlJs } from './load-sql-js.js';
import { migrate } from './migrate.js';

export interface OpenAuditDbOptions {
  persist: AuditDbPersist;
  wasmUrl?: string;
}

export async function openAuditDb(
  options: OpenAuditDbOptions,
): Promise<AuditRepository> {
  const initSqlJs = loadSqlJs();
  const SQL = await initSqlJs(
    options.wasmUrl
      ? {
          locateFile: () => options.wasmUrl!,
        }
      : undefined,
  );

  const existing = await options.persist.load();
  const database = existing
    ? new SQL.Database(existing)
    : new SQL.Database();

  migrate(database);
  return createAuditRepository(database, options.persist);
}

export async function openMemoryAuditDb(): Promise<AuditRepository> {
  return openAuditDb({
    persist: {
      load: async () => null,
      save: async () => undefined,
    },
  });
}
