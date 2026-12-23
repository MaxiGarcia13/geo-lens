import { Buffer } from 'node:buffer';
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';

interface SeaApi {
  isSea: () => boolean;
  getRawAsset: (key: string) => ArrayBuffer;
}

export function nativeBindingFileName(
  platform: NodeJS.Platform = process.platform,
  arch: string = process.arch,
): string {
  if (platform === 'darwin' && arch === 'arm64') {
    return 'keyring.darwin-arm64.node';
  }
  if (platform === 'darwin' && arch === 'x64') {
    return 'keyring.darwin-x64.node';
  }
  if (platform === 'win32' && arch === 'x64') {
    return 'keyring.win32-x64-msvc.node';
  }
  if (platform === 'linux' && arch === 'x64') {
    return 'keyring.linux-x64-gnu.node';
  }

  throw new Error(`Unsupported geo-lens-mcp platform: ${platform}-${arch}`);
}

export function prepareBundledRuntime(): void {
  const sea = loadSeaApi();
  if (!sea?.isSea()) {
    return;
  }

  const extractDir = mkdtempSync(path.join(tmpdir(), 'geo-lens-mcp-'));
  const wasmPath = path.join(extractDir, 'sql-wasm.wasm');
  writeFileSync(wasmPath, Buffer.from(sea.getRawAsset('sql-wasm.wasm')));
  process.env.GEO_LENS_SQL_WASM = wasmPath;

  const nativeName = nativeBindingFileName();
  const nativePath = path.join(extractDir, nativeName);
  writeFileSync(nativePath, Buffer.from(sea.getRawAsset(nativeName)));
  process.env.NAPI_RS_NATIVE_LIBRARY_PATH = nativePath;
}

export function bundledSqlWasmPath(): string | undefined {
  const wasmPath = process.env.GEO_LENS_SQL_WASM?.trim();
  if (wasmPath && existsSync(wasmPath)) {
    return wasmPath;
  }
  return undefined;
}

function loadSeaApi(): SeaApi | null {
  try {
    const require = createRequire(import.meta.url);
    return require('node:sea') as SeaApi;
  } catch {
    return null;
  }
}
