import type { Database } from 'sql.js';
import sqlJsModule from 'sql.js';

interface SqlJsStatic {
  Database: new (data?: ArrayLike<number> | null) => Database;
}

interface InitSqlJsOptions {
  locateFile?: (file: string) => string;
}

type InitSqlJs = (config?: InitSqlJsOptions) => Promise<SqlJsStatic>;

export function loadSqlJs(): InitSqlJs {
  const candidate = sqlJsModule as unknown as InitSqlJs | { default: InitSqlJs };

  if (typeof candidate === 'function') {
    return candidate;
  }

  if (typeof candidate?.default === 'function') {
    return candidate.default;
  }

  throw new Error('sql.js did not export an initializer');
}
