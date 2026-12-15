import type { LlmProbeCredentials } from './types.js';

export const DEFAULT_OPENAI_MODEL = 'gpt-4.1-mini';
export const DEFAULT_ANTHROPIC_MODEL = 'claude-sonnet-4-5';
export const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';
export const DEFAULT_GROK_MODEL = 'grok-3-mini';
export const DEFAULT_GROQ_MODEL = 'llama-3.3-70b-versatile';
export const DEFAULT_OPENROUTER_MODEL = 'openai/gpt-4o-mini';

export type LlmProviderId
  = | 'openai'
    | 'anthropic'
    | 'gemini'
    | 'grok'
    | 'groq'
    | 'openrouter';

type ApiKeyField = {
  [K in keyof LlmProbeCredentials]-?: K extends `${string}ApiKey` ? K : never;
}[keyof LlmProbeCredentials];

type ModelField = {
  [K in keyof LlmProbeCredentials]-?: K extends `${string}Model` ? K : never;
}[keyof LlmProbeCredentials];

export interface LlmProviderDefinition {
  id: LlmProviderId;
  label: string;
  baseUrl: string;
  apiKeyField: ApiKeyField;
  modelField: ModelField;
  defaultModel: string;
  headers?: Record<string, string>;
  temperature?: number;
}

export const LLM_PROVIDERS: readonly LlmProviderDefinition[] = [
  {
    id: 'openai',
    label: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    apiKeyField: 'openaiApiKey',
    modelField: 'openaiModel',
    defaultModel: DEFAULT_OPENAI_MODEL,
    temperature: 0,
  },
  {
    id: 'anthropic',
    label: 'Anthropic',
    baseUrl: 'https://api.anthropic.com/v1/',
    apiKeyField: 'anthropicApiKey',
    modelField: 'anthropicModel',
    defaultModel: DEFAULT_ANTHROPIC_MODEL,
    // Anthropic OpenAI-compat rejects temperature < 1 on newer Claude models.
  },
  {
    id: 'gemini',
    label: 'Gemini',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai/',
    apiKeyField: 'geminiApiKey',
    modelField: 'geminiModel',
    defaultModel: DEFAULT_GEMINI_MODEL,
    temperature: 0,
  },
  {
    id: 'grok',
    label: 'Grok',
    baseUrl: 'https://api.x.ai/v1',
    apiKeyField: 'grokApiKey',
    modelField: 'grokModel',
    defaultModel: DEFAULT_GROK_MODEL,
    temperature: 0,
  },
  {
    id: 'groq',
    label: 'Groq',
    baseUrl: 'https://api.groq.com/openai/v1',
    apiKeyField: 'groqApiKey',
    modelField: 'groqModel',
    defaultModel: DEFAULT_GROQ_MODEL,
    temperature: 0,
  },
  {
    id: 'openrouter',
    label: 'OpenRouter',
    baseUrl: 'https://openrouter.ai/api/v1',
    apiKeyField: 'openRouterApiKey',
    modelField: 'openRouterModel',
    defaultModel: DEFAULT_OPENROUTER_MODEL,
    temperature: 0,
    headers: {
      'HTTP-Referer': 'https://github.com/MaxiGarcia13/geo-lens',
      'X-Title': 'Geo Lens',
    },
  },
];
