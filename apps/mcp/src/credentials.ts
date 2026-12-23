import type { LlmProbeCredentials } from '@geo-lens/analysis';
import { createRequire } from 'node:module';
import process from 'node:process';

interface KeyringEntry {
  getPassword: () => string | null;
}

interface KeyringModule {
  Entry: new (service: string, account: string) => KeyringEntry;
}

const KEYRING_SERVICE = 'geo-lens';
const OPENAI_ACCOUNT = 'openai_api_key';
const ANTHROPIC_ACCOUNT = 'anthropic_api_key';
const GEMINI_ACCOUNT = 'gemini_api_key';
const GROK_ACCOUNT = 'grok_api_key';
const GROQ_ACCOUNT = 'groq_api_key';
const OPENROUTER_ACCOUNT = 'openrouter_api_key';

export function loadLlmCredentials(): LlmProbeCredentials {
  return {
    openaiApiKey: readEnv('GEO_LENS_OPENAI_API_KEY') ?? readKeyring(OPENAI_ACCOUNT),
    anthropicApiKey: readEnv('GEO_LENS_ANTHROPIC_API_KEY') ?? readKeyring(ANTHROPIC_ACCOUNT),
    geminiApiKey: readEnv('GEO_LENS_GEMINI_API_KEY') ?? readKeyring(GEMINI_ACCOUNT),
    grokApiKey: readEnv('GEO_LENS_GROK_API_KEY') ?? readKeyring(GROK_ACCOUNT),
    groqApiKey: readEnv('GEO_LENS_GROQ_API_KEY') ?? readKeyring(GROQ_ACCOUNT),
    openRouterApiKey: readEnv('GEO_LENS_OPENROUTER_API_KEY') ?? readKeyring(OPENROUTER_ACCOUNT),
    openaiModel: readEnv('GEO_LENS_OPENAI_MODEL'),
    anthropicModel: readEnv('GEO_LENS_ANTHROPIC_MODEL'),
    geminiModel: readEnv('GEO_LENS_GEMINI_MODEL'),
    grokModel: readEnv('GEO_LENS_GROK_MODEL'),
    groqModel: readEnv('GEO_LENS_GROQ_MODEL'),
    openRouterModel: readEnv('GEO_LENS_OPENROUTER_MODEL'),
  };
}

function readEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value && value.length > 0
    ? value
    : undefined;
}

function readKeyring(account: string): string | undefined {
  try {
    const require = createRequire(import.meta.url);
    const { Entry } = require('@napi-rs/keyring') as KeyringModule;
    const value = new Entry(KEYRING_SERVICE, account).getPassword()?.trim();
    return value && value.length > 0
      ? value
      : undefined;
  } catch {
    return undefined;
  }
}
