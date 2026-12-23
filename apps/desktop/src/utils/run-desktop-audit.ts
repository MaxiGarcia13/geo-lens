import type {
  AuditProgressStep,
  LlmProbeCredentials,
  LlmProviderId,
} from '@geo-lens/analysis';
import type { AuditInput, AuditResult } from '@geo-lens/shared';
import { LLM_PROVIDERS, runAudit } from '@geo-lens/analysis';
import { isTauri } from '@tauri-apps/api/core';
import { useSettingsStore } from '#/stores/settings-store.js';
import { createViteDevProxyFetch } from '#/utils/vite-dev-proxy-fetch.js';

export interface RunDesktopAuditOptions {
  onProgress?: (step: AuditProgressStep) => void;
  providerIds?: LlmProviderId[];
}

export async function runDesktopAudit(
  input: Omit<AuditInput, 'brand'> & { brand?: string },
  options: RunDesktopAuditOptions = {},
): Promise<AuditResult> {
  const fetchImpl = await resolveDesktopFetch();
  const llmCredentials = resolveDesktopLlmCredentials(options.providerIds);

  return runAudit(input, {
    fetchImpl,
    onProgress: options.onProgress,
    llmCredentials,
    responseLanguage: useSettingsStore.getState().locale,
  });
}

function resolveDesktopLlmCredentials(
  providerIds?: LlmProviderId[],
): LlmProbeCredentials {
  const {
    openaiApiKey,
    anthropicApiKey,
    geminiApiKey,
    grokApiKey,
    groqApiKey,
    openRouterApiKey,
  } = useSettingsStore.getState();

  const allCredentials: LlmProbeCredentials = {
    openaiApiKey: openaiApiKey.trim() || undefined,
    anthropicApiKey: anthropicApiKey.trim() || undefined,
    geminiApiKey: geminiApiKey.trim() || undefined,
    grokApiKey: grokApiKey.trim() || undefined,
    groqApiKey: groqApiKey.trim() || undefined,
    openRouterApiKey: openRouterApiKey.trim() || undefined,
  };

  if (providerIds == null) {
    return allCredentials;
  }

  if (providerIds.length === 0) {
    return {};
  }

  const selected = new Set(providerIds);
  const filtered: LlmProbeCredentials = {};

  for (const provider of LLM_PROVIDERS) {
    if (!selected.has(provider.id)) {
      continue;
    }

    const apiKey = allCredentials[provider.apiKeyField];
    if (apiKey) {
      filtered[provider.apiKeyField] = apiKey;
    }
  }

  return filtered;
}

async function resolveDesktopFetch(): Promise<typeof fetch> {
  if (isTauri()) {
    const { fetch: tauriFetch } = await import('@tauri-apps/plugin-http');
    return tauriFetch as unknown as typeof fetch;
  }

  // Browser-only Vite dev cannot crawl third-party origins (CORS).
  if (import.meta.env.DEV) {
    return createViteDevProxyFetch();
  }

  return globalThis.fetch.bind(globalThis);
}
