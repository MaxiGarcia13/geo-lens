import type { AuditResult } from '@geo-lens/shared';

export interface AuditListItem {
  id: string;
  brand: string;
  url: string;
  score: number;
  createdAt: string;
}

export interface AuditDbPersist {
  load: () => Promise<Uint8Array | null>;
  save: (data: Uint8Array) => Promise<void>;
}

export interface AuditRepository {
  saveAudit: (result: AuditResult) => Promise<AuditResult>;
  listAudits: () => Promise<AuditListItem[]>;
  getAudit: (id: string) => Promise<AuditResult | null>;
  close: () => Promise<void>;
}
