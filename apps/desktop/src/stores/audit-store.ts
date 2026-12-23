import type { AuditProgressStep, LlmProviderId } from '@geo-lens/analysis';
import type { AuditListItem } from '@geo-lens/db';
import type { AuditResult } from '@geo-lens/shared';
import type { AuditError } from '#/utils/classify-audit-error.js';
import { create } from 'zustand';
import { getAuditDb } from '#/utils/audit-db.js';
import {
  classifyAuditError,
  saveFailedError,
} from '#/utils/classify-audit-error.js';
import { runDesktopAudit } from '#/utils/run-desktop-audit.js';

interface AuditState {
  url: string;
  brand: string;
  includeAiVisibility: boolean;
  selectedProviderIds: LlmProviderId[];
  activeStepId: AuditProgressStep;
  result: AuditResult | null;
  auditError: AuditError | null;
  isRunning: boolean;
  historyItems: AuditListItem[];
  historyLoaded: boolean;
  setUrl: (url: string) => void;
  setBrand: (brand: string) => void;
  setIncludeAiVisibility: (include: boolean) => void;
  setSelectedProviderIds: (providerIds: LlmProviderId[]) => void;
  clearAuditError: () => void;
  runAudit: () => Promise<string | null>;
  loadHistory: () => Promise<void>;
  openHistoryAudit: (id: string) => Promise<boolean>;
}

export const useAuditStore = create<AuditState>((set, get) => ({
  url: '',
  brand: '',
  includeAiVisibility: false,
  selectedProviderIds: [],
  activeStepId: 'crawl',
  result: null,
  auditError: null,
  isRunning: false,
  historyItems: [],
  historyLoaded: false,
  setUrl: (url) => set({ url }),
  setBrand: (brand) => set({ brand }),
  setIncludeAiVisibility: (includeAiVisibility) => set({ includeAiVisibility }),
  setSelectedProviderIds: (selectedProviderIds) => set({ selectedProviderIds }),
  clearAuditError: () => set({ auditError: null }),
  runAudit: async () => {
    const {
      url,
      brand,
      includeAiVisibility,
      selectedProviderIds,
    } = get();
    set({
      auditError: null,
      activeStepId: 'crawl',
      isRunning: true,
      result: null,
    });

    let result: AuditResult;
    try {
      result = await runDesktopAudit(
        {
          url: url.trim(),
          brand: includeAiVisibility
            ? brand.trim()
            : (brand.trim() || undefined),
          includeAiVisibility,
        },
        {
          onProgress: (step) => set({ activeStepId: step }),
          providerIds: includeAiVisibility
            ? selectedProviderIds
            : [],
        },
      );
    } catch (error) {
      console.error('Audit failed', error);
      set({
        isRunning: false,
        auditError: classifyAuditError(error),
      });
      return null;
    }

    try {
      const saved = await persistAudit(result);
      set({
        result: saved,
        isRunning: false,
      });
      return saved.id ?? null;
    } catch (error) {
      console.error('Audit save failed', error);
      set({
        isRunning: false,
        auditError: saveFailedError(),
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

async function persistAudit(result: AuditResult): Promise<AuditResult> {
  const db = await getAuditDb();
  const saved = await db.saveAudit(result);
  const historyItems = await db.listAudits();
  useAuditStore.setState({ historyItems, historyLoaded: true });
  return saved;
}
