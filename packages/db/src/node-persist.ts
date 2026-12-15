import type { AuditDbPersist } from './types.js';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { AUDIT_DB_FILENAME } from './paths.js';

export function createNodeFilePersist(dataDir: string): AuditDbPersist {
  const filePath = path.join(dataDir, AUDIT_DB_FILENAME);

  return {
    async load() {
      try {
        const buffer = await readFile(filePath);
        return new Uint8Array(buffer);
      } catch (error) {
        if (isNotFoundError(error)) {
          return null;
        }
        throw error;
      }
    },

    async save(data) {
      await mkdir(dataDir, { recursive: true });
      await writeFile(filePath, data);
    },
  };
}

function isNotFoundError(error: unknown): boolean {
  return (
    typeof error === 'object'
    && error !== null
    && 'code' in error
    && (error as { code?: string }).code === 'ENOENT'
  );
}
