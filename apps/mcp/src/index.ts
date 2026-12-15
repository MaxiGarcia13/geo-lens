#!/usr/bin/env node
import process from 'node:process';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createGeoLensMcpServer } from './create-server.js';

async function main(): Promise<void> {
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
