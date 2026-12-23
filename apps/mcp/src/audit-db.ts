import type { AuditRepository } from '@geo-lens/db';
import { openAuditDb } from '@geo-lens/db';
import { createNodeFilePersist, resolveNodeAppDataDir } from '@geo-lens/db/node';
import { bundledSqlWasmPath } from './prepare-bundled-runtime.js';

let repositoryPromise: Promise<AuditRepository> | null = null;

export function getAuditDb(): Promise<AuditRepository> {
  if (!repositoryPromise) {
    repositoryPromise = openAuditDb({
      persist: createNodeFilePersist(resolveNodeAppDataDir()),
      wasmUrl: bundledSqlWasmPath(),
    });
  }
  return repositoryPromise;
}
