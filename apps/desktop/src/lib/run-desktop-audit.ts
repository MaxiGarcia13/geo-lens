import type { AuditProgressStep } from '@geo-lens/analysis';
import type { AuditInput, AuditResult } from '@geo-lens/shared';
import { runAudit } from '@geo-lens/analysis';
import { isTauri } from '@tauri-apps/api/core';

export interface RunDesktopAuditOptions {
  onProgress?: (step: AuditProgressStep) => void;
}

export async function runDesktopAudit(
  input: AuditInput,
  options: RunDesktopAuditOptions = {},
): Promise<AuditResult> {
  const fetchImpl = await resolveFetchImpl();

  return runAudit(input, {
    fetchImpl,
    onProgress: options.onProgress,
  });
}

async function resolveFetchImpl(): Promise<typeof fetch> {
  if (!isTauri()) {
    return globalThis.fetch.bind(globalThis);
  }

  const { fetch: tauriFetch } = await import('@tauri-apps/plugin-http');
  return tauriFetch as unknown as typeof fetch;
}
