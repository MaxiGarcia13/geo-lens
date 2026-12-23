import type { LlmProviderId } from '@geo-lens/analysis';
import { LLM_PROVIDERS } from '@geo-lens/analysis';
import { useSettingsStore } from '#/stores/settings-store.js';

export function listConfiguredLlmProviders(): LlmProviderId[] {
  const settings = useSettingsStore.getState();
  const keysByField = {
    openaiApiKey: settings.openaiApiKey,
    anthropicApiKey: settings.anthropicApiKey,
    geminiApiKey: settings.geminiApiKey,
    grokApiKey: settings.grokApiKey,
    groqApiKey: settings.groqApiKey,
    openRouterApiKey: settings.openRouterApiKey,
  };

  return LLM_PROVIDERS
    .filter((provider) => keysByField[provider.apiKeyField].trim().length > 0)
    .map((provider) => provider.id);
}

export function providerLabel(providerId: LlmProviderId): string {
  const provider = LLM_PROVIDERS.find((entry) => entry.id === providerId);
  return provider?.label ?? providerId;
}
