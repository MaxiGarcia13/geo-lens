export type ResponseLanguage = 'en' | 'es';

export interface LlmProbeCredentials {
  openaiApiKey?: string;
  anthropicApiKey?: string;
  geminiApiKey?: string;
  grokApiKey?: string;
  groqApiKey?: string;
  openRouterApiKey?: string;
  openaiModel?: string;
  anthropicModel?: string;
  geminiModel?: string;
  grokModel?: string;
  groqModel?: string;
  openRouterModel?: string;
}

export interface ProbeClientConfig {
  credentials: LlmProbeCredentials;
  fetchImpl?: typeof fetch;
}

export interface ChatCompletionClient {
  providerLabel: string;
  complete: (prompt: string) => Promise<string>;
}
