#!/usr/bin/env node
import process from 'node:process';
import { prepareBundledRuntime } from './prepare-bundled-runtime.js';

prepareBundledRuntime();

async function main(): Promise<void> {
  const { StdioServerTransport } = await import('@modelcontextprotocol/sdk/server/stdio.js');
  const { createGeoLensMcpServer } = await import('./create-server.js');
  const server = createGeoLensMcpServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error: unknown) => {
  const message = error instanceof Error
    ? error.message
    : 'Failed to start geo-lens-mcp';
  console.error(message);
  process.exit(1);
});
