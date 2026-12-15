import type { AuditProgressStep } from '@geo-lens/analysis';
import type { AuditListItem } from '@geo-lens/db';
import type { AuditResult } from '@geo-lens/shared';
import { create } from 'zustand';
import { getAuditDb } from '#/utils/audit-db.js';
import { runDesktopAudit } from '#/utils/run-desktop-audit.js';

interface AuditState {
  url: string;
  brand: string;
  includeAiVisibility: boolean;
  activeStepId: AuditProgressStep;
  result: AuditResult | null;
  auditError: string | null;
  isRunning: boolean;
  historyItems: AuditListItem[];
  historyLoaded: boolean;
  setUrl: (url: string) => void;
  setBrand: (brand: string) => void;
  setIncludeAiVisibility: (include: boolean) => void;
  clearAuditError: () => void;
  runAudit: () => Promise<string | null>;
  loadHistory: () => Promise<void>;
  openHistoryAudit: (id: string) => Promise<boolean>;
}

export const useAuditStore = create<AuditState>((set, get) => ({
  url: '',
  brand: '',
  includeAiVisibility: false,
  activeStepId: 'crawl',
  result: null,
  auditError: null,
  isRunning: false,
  historyItems: [],
  historyLoaded: false,
  setUrl: (url) => set({ url }),
  setBrand: (brand) => set({ brand }),
  setIncludeAiVisibility: (includeAiVisibility) => set({ includeAiVisibility }),
  clearAuditError: () => set({ auditError: null }),
  runAudit: async () => {
    const { url, brand, includeAiVisibility } = get();
    set({
      auditError: null,
      activeStepId: 'crawl',
      isRunning: true,
      result: null,
    });

    try {
      const result = await runDesktopAudit(
        {
          url: url.trim(),
          brand: includeAiVisibility
            ? brand.trim()
            : undefined,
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
      set({
        result,
        url: result.input.url,
        brand: result.input.brand,
        includeAiVisibility: result.input.includeAiVisibility,
        auditError: null,
      });
      return true;
    } catch {
      return false;
    }
  },
}));
