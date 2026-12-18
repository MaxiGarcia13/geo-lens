import type { AiEvidence, Finding } from '@geo-lens/shared';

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

export interface LlmProbeRequest {
  brand: string;
  url: string;
  region?: string;
  credentials: LlmProbeCredentials;
  fetchImpl?: typeof fetch;
}

export interface LlmProbeResult {
  score: number | null;
  verdict: string;
  evidence: AiEvidence[];
  findings: Finding[];
}

export interface ChatCompletionClient {
  providerLabel: string;
  complete: (prompt: string) => Promise<string>;
}
