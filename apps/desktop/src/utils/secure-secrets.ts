import { invoke, isTauri } from '@tauri-apps/api/core';

const memorySecrets = new Map<string, string>();

export const SECRET_ACCOUNTS = {
  openaiApiKey: 'openai_api_key',
  anthropicApiKey: 'anthropic_api_key',
} as const;

export async function getSecret(account: string): Promise<string | null> {
  if (!isTauri()) {
    return memorySecrets.get(account) ?? null;
  }

  return invoke<string | null>('get_secret', { account });
}

export async function setSecret(account: string, value: string): Promise<void> {
  const trimmed = value.trim();

  if (!isTauri()) {
    if (trimmed.length === 0) {
      memorySecrets.delete(account);
    } else {
      memorySecrets.set(account, trimmed);
    }
    return;
  }

  await invoke('set_secret', { account, value: trimmed });
}
