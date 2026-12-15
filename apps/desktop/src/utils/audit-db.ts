import type { AuditRepository } from '@geo-lens/db';
import { openAuditDb } from '@geo-lens/db';
import { isTauri } from '@tauri-apps/api/core';
import sqlWasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import { createTauriFilePersist } from '#/utils/tauri-file-persist.js';

let repositoryPromise: Promise<AuditRepository> | null = null;

export function getAuditDb(): Promise<AuditRepository> {
  if (!repositoryPromise) {
    repositoryPromise = openDesktopAuditDb();
  }
  return repositoryPromise;
}

async function openDesktopAuditDb(): Promise<AuditRepository> {
  const persist = isTauri()
    ? await createTauriFilePersist()
    : {
        load: async () => null,
        save: async () => undefined,
      };

  return openAuditDb({
    persist,
    wasmUrl: sqlWasmUrl,
  });
}
