import { invoke, isTauri } from '@tauri-apps/api/core';
import {
  bundledMcpServerConfig,
  formatGeoLensMcpConfig,
} from '#/utils/mcp-config.js';

export async function resolveGeoLensMcpConfig(): Promise<string> {
  if (isTauri() && import.meta.env.PROD) {
    const sidecarPath = await invoke<string>('mcp_sidecar_path');
    return formatGeoLensMcpConfig(bundledMcpServerConfig(sidecarPath));
  }

  return formatGeoLensMcpConfig();
}
