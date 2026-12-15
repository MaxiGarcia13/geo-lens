import type { Database } from 'sql.js';
import { MIGRATIONS, SCHEMA_VERSION } from './schema.js';

export function migrate(database: Database): void {
  database.run(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version INTEGER PRIMARY KEY NOT NULL
    );
  `);

  const row = database.exec(
    'SELECT COALESCE(MAX(version), 0) AS version FROM schema_migrations;',
  );
  const currentVersion = Number(row[0]?.values[0]?.[0] ?? 0);

  for (let version = currentVersion; version < SCHEMA_VERSION; version += 1) {
    const sql = MIGRATIONS[version];
    if (!sql) {
      throw new Error(`Missing migration for version ${version + 1}`);
    }
    database.run(sql);
    database.run('INSERT INTO schema_migrations (version) VALUES (?);', [version + 1]);
  }
}
