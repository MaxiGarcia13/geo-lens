import { describe, expect, it } from 'vitest';
import {
  assertPublicAuditUrl,
  UnsafeAuditUrlError,
} from '../src/utils/assert-public-audit-url.js';

describe('assertPublicAuditUrl', () => {
  it('rejects localhost and private IP addresses', async () => {
    await expect(assertPublicAuditUrl('http://localhost/')).rejects.toBeInstanceOf(UnsafeAuditUrlError);
    await expect(assertPublicAuditUrl('http://127.0.0.1/')).rejects.toBeInstanceOf(UnsafeAuditUrlError);
    await expect(assertPublicAuditUrl('http://192.168.1.20/')).rejects.toBeInstanceOf(UnsafeAuditUrlError);
    await expect(assertPublicAuditUrl('http://10.0.0.8/')).rejects.toBeInstanceOf(UnsafeAuditUrlError);
    await expect(assertPublicAuditUrl('http://[::1]/')).rejects.toBeInstanceOf(UnsafeAuditUrlError);
  });

  it('rejects hosts that resolve to a private address', async () => {
    await expect(assertPublicAuditUrl(
      'https://internal.example',
      async () => ['10.1.2.3'],
    )).rejects.toBeInstanceOf(UnsafeAuditUrlError);
  });

  it('accepts a public hostname', async () => {
    const parsed = await assertPublicAuditUrl(
      'geolens.app',
      async () => ['1.1.1.1'],
    );
    expect(parsed.toString()).toBe('https://geolens.app/');
  });
});
