import { describe, expect, it } from 'vitest';
import {
  buildGeoLensMcpConfig,
  formatGeoLensMcpConfig,
} from '../src/utils/mcp-config.js';

describe('mcp config', () => {
  it('formats a Cursor mcpServers snippet', () => {
    const json = formatGeoLensMcpConfig({
      command: 'node',
      args: ['/tmp/geo-lens/apps/mcp/bin/geo-lens-mcp.mjs'],
    });

    expect(JSON.parse(json)).toEqual(
      buildGeoLensMcpConfig({
        command: 'node',
        args: ['/tmp/geo-lens/apps/mcp/bin/geo-lens-mcp.mjs'],
      }),
    );
    expect(json).toContain('geo-lens-mcp.mjs');
  });
});
