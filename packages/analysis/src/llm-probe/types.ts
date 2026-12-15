import type { AiEvidence, Finding } from '@geo-lens/shared';

export interface LlmProbeCredentials {
  openaiApiKey?: string;
  anthropicApiKey?: string;
  openaiModel?: string;
  anthropicModel?: string;
}

export interface LlmProbeRequest {
  brand: string;
  url: string;
  credentials: LlmProbeCredentials;
  fetchImpl?: typeof fetch;
}

export interface LlmProbeResult {
  score: number;
  verdict: string;
  evidence: AiEvidence[];
  findings: Finding[];
}

export interface ChatCompletionClient {
  providerLabel: string;
  complete: (prompt: string) => Promise<string>;
}

export const MAX_PROBE_PROMPTS = 2;
export const DEFAULT_OPENAI_MODEL = 'gpt-4.1-mini';
export const DEFAULT_ANTHROPIC_MODEL = 'claude-sonnet-4-5';
