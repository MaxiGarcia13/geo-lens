declare const __GEO_LENS_WORKSPACE_ROOT__: string | undefined;

export interface GeoLensMcpServerConfig {
  command: string;
  args: string[];
}

export interface GeoLensMcpConfig {
  mcpServers: {
    'geo-lens': GeoLensMcpServerConfig;
  };
}

export function buildGeoLensMcpConfig(
  server: GeoLensMcpServerConfig = defaultDevMcpServerConfig(),
): GeoLensMcpConfig {
  return {
    mcpServers: {
      'geo-lens': server,
    },
  };
}

export function formatGeoLensMcpConfig(
  server?: GeoLensMcpServerConfig,
): string {
  return `${JSON.stringify(buildGeoLensMcpConfig(server), null, 2)}\n`;
}

export function bundledMcpServerConfig(sidecarPath: string): GeoLensMcpServerConfig {
  return {
    command: sidecarPath,
    args: [],
  };
}

export function defaultDevMcpServerConfig(): GeoLensMcpServerConfig {
  const workspaceRoot = resolveWorkspaceRoot();
  if (workspaceRoot) {
    return {
      command: 'node',
      args: [`${workspaceRoot}/apps/mcp/bin/geo-lens-mcp.mjs`],
    };
  }

  return {
    command: 'pnpm',
    args: [
      '--filter',
      '@geo-lens/mcp',
      'exec',
      'geo-lens-mcp',
    ],
  };
}

function resolveWorkspaceRoot(): string | null {
  if (typeof __GEO_LENS_WORKSPACE_ROOT__ !== 'string') {
    return null;
  }

  const injected = __GEO_LENS_WORKSPACE_ROOT__.trim();
  return injected.length > 0
    ? injected
    : null;
}
