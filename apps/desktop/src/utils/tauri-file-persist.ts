import type { AuditDbPersist } from '@geo-lens/db';
import { APP_DATA_DIR_NAME, AUDIT_DB_FILENAME } from '@geo-lens/db';
import { dataDir, join } from '@tauri-apps/api/path';
import { exists, mkdir, readFile, writeFile } from '@tauri-apps/plugin-fs';

export async function createTauriFilePersist(): Promise<AuditDbPersist> {
  const dataRoot = await dataDir();
  const dataDirectory = await join(dataRoot, APP_DATA_DIR_NAME);
  const filePath = await join(dataDirectory, AUDIT_DB_FILENAME);

  return {
    async load() {
      if (!(await exists(filePath))) {
        return null;
      }
      return readFile(filePath);
    },

    async save(data) {
      if (!(await exists(dataDirectory))) {
        await mkdir(dataDirectory, { recursive: true });
      }
      await writeFile(filePath, data);
    },
  };
}
