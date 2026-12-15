import type { LlmProbeCredentials } from '@geo-lens/analysis';
import process from 'node:process';
import { Entry } from '@napi-rs/keyring';

const KEYRING_SERVICE = 'geo-lens';
const OPENAI_ACCOUNT = 'openai_api_key';
const ANTHROPIC_ACCOUNT = 'anthropic_api_key';

export function loadLlmCredentials(): LlmProbeCredentials {
  return {
    openaiApiKey: readEnv('GEO_LENS_OPENAI_API_KEY') ?? readKeyring(OPENAI_ACCOUNT),
    anthropicApiKey: readEnv('GEO_LENS_ANTHROPIC_API_KEY') ?? readKeyring(ANTHROPIC_ACCOUNT),
    openaiModel: readEnv('GEO_LENS_OPENAI_MODEL'),
    anthropicModel: readEnv('GEO_LENS_ANTHROPIC_MODEL'),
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
    const value = new Entry(KEYRING_SERVICE, account).getPassword()?.trim();
    return value && value.length > 0
      ? value
      : undefined;
  } catch {
    return undefined;
  }
}
