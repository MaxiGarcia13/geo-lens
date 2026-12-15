import type { AuditProgressStep } from '@geo-lens/analysis';
import type { AuditListItem } from '@geo-lens/db';
import type { AuditResult } from '@geo-lens/shared';
import { create } from 'zustand';
import { getAuditDb } from '#/utils/audit-db.js';
import { runDesktopAudit } from '#/utils/run-desktop-audit.js';

interface AuditState {
  brand: string;
  url: string;
  includeAiVisibility: boolean;
  activeStepId: AuditProgressStep;
  result: AuditResult | null;
  auditError: string | null;
  isRunning: boolean;
  historyItems: AuditListItem[];
  historyLoaded: boolean;
  setBrand: (brand: string) => void;
  setUrl: (url: string) => void;
  setIncludeAiVisibility: (include: boolean) => void;
  clearAuditError: () => void;
  runAudit: () => Promise<string | null>;
  loadHistory: () => Promise<void>;
  openHistoryAudit: (id: string) => Promise<boolean>;
}

export const useAuditStore = create<AuditState>((set, get) => ({
  brand: '',
  url: '',
  includeAiVisibility: false,
  activeStepId: 'crawl',
  result: null,
  auditError: null,
  isRunning: false,
  historyItems: [],
  historyLoaded: false,
  setBrand: (brand) => set({ brand }),
  setUrl: (url) => set({ url }),
  setIncludeAiVisibility: (includeAiVisibility) => set({ includeAiVisibility }),
  clearAuditError: () => set({ auditError: null }),
  runAudit: async () => {
    const { brand, url, includeAiVisibility } = get();
    set({
      auditError: null,
      activeStepId: 'crawl',
      isRunning: true,
      result: null,
    });

    try {
      const result = await runDesktopAudit(
        {
          brand: brand.trim(),
          url: url.trim(),
          includeAiVisibility,
        },
        {
          onProgress: (step) => set({ activeStepId: step }),
        },
      );

      const db = await getAuditDb();
      const saved = await db.saveAudit(result);
      const historyItems = await db.listAudits();

      set({
        result: saved,
        historyItems,
        historyLoaded: true,
        isRunning: false,
      });
      return saved.id ?? null;
    } catch (error) {
      console.error('Audit failed', error);
      set({
        isRunning: false,
        auditError: 'failed',
      });
      return null;
    }
  },
  loadHistory: async () => {
    try {
      const db = await getAuditDb();
      const historyItems = await db.listAudits();
      set({ historyItems, historyLoaded: true });
    } catch {
      set({ historyItems: [], historyLoaded: true });
    }
  },
  openHistoryAudit: async (id) => {
    try {
      const db = await getAuditDb();
      const result = await db.getAudit(id);
      if (!result) {
        return false;
      }
      set({ result });
      return true;
    } catch {
      return false;
    }
  },
}));
