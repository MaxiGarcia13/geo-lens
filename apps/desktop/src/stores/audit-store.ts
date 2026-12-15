import type { AuditProgressStep } from '@geo-lens/analysis';
import type { AuditResult } from '@geo-lens/shared';
import { create } from 'zustand';
import { runDesktopAudit } from '#/lib/run-desktop-audit.js';

interface AuditState {
  brand: string;
  url: string;
  includeAiVisibility: boolean;
  activeStepId: AuditProgressStep;
  result: AuditResult | null;
  auditError: string | null;
  isRunning: boolean;
  setBrand: (brand: string) => void;
  setUrl: (url: string) => void;
  setIncludeAiVisibility: (include: boolean) => void;
  clearAuditError: () => void;
  runAudit: () => Promise<boolean>;
}

export const useAuditStore = create<AuditState>((set, get) => ({
  brand: '',
  url: '',
  includeAiVisibility: false,
  activeStepId: 'crawl',
  result: null,
  auditError: null,
  isRunning: false,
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
      set({ result, isRunning: false });
      return true;
    } catch {
      set({
        isRunning: false,
        auditError: 'failed',
      });
      return false;
    }
  },
}));
