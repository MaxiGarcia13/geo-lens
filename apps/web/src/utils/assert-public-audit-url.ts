import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';
import { isPrivateIp } from './is-private-ip.js';

export class UnsafeAuditUrlError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UnsafeAuditUrlError';
  }
}

export type LookupHost = (hostname: string) => Promise<string[]>;

const BLOCKED_HOSTNAMES = new Set([
  'localhost',
  'metadata.google.internal',
]);

export async function assertPublicAuditUrl(
  rawUrl: string,
  lookupHost: LookupHost = lookupHostAddresses,
): Promise<URL> {
  const parsed = parseAuditUrl(rawUrl);
  const hostname = parsed.hostname.replace(/^\[|\]$/g, '').toLowerCase();

  if (BLOCKED_HOSTNAMES.has(hostname) || hostname.endsWith('.localhost') || hostname.endsWith('.local')) {
    throw new UnsafeAuditUrlError('Audit URL host is not allowed');
  }

  const addresses = isIP(hostname)
    ? [hostname]
    : await lookupHost(hostname);

  if (addresses.length === 0 || addresses.some((address) => isPrivateIp(address))) {
    throw new UnsafeAuditUrlError('Audit URL host is not allowed');
  }

  return parsed;
}

function parseAuditUrl(rawUrl: string): URL {
  const trimmed = rawUrl.trim();
  if (trimmed.length === 0) {
    throw new Error('Audit URL is required');
  }

  try {
    const parsed = new URL(trimmed.includes('://')
      ? trimmed
      : `https://${trimmed}`);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      throw new Error('Audit URL must use http or https');
    }
    if (parsed.username || parsed.password) {
      throw new UnsafeAuditUrlError('Audit URL host is not allowed');
    }
    return parsed;
  } catch (error) {
    if (error instanceof UnsafeAuditUrlError || (error instanceof Error && error.message.startsWith('Audit URL'))) {
      throw error;
    }
    throw new Error('Audit URL is invalid');
  }
}

async function lookupHostAddresses(hostname: string): Promise<string[]> {
  const results = await lookup(hostname, { all: true });
  return results.map((result) => result.address);
}
