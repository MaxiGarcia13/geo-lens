import type { LlmProbeCredentials } from './types.js';

export function hasAnyApiKey(credentials: LlmProbeCredentials | undefined): boolean {
  if (credentials == null) {
    return false;
  }

  return Boolean(
    credentials.openaiApiKey?.trim()
    || credentials.anthropicApiKey?.trim()
    || credentials.geminiApiKey?.trim()
    || credentials.grokApiKey?.trim()
    || credentials.groqApiKey?.trim()
    || credentials.openRouterApiKey?.trim(),
  );
}
