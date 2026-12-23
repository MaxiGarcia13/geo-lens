import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function geoLensMcpVersion(): string {
  const packageJsonPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '../package.json');
  try {
    const parsed = JSON.parse(readFileSync(packageJsonPath, 'utf8')) as { version?: string };
    if (parsed.version && parsed.version.length > 0) {
      return parsed.version;
    }
  } catch {
    // Bundled SEA builds bake the version in at compile time.
  }

  if (typeof __GEO_LENS_VERSION__ === 'string' && __GEO_LENS_VERSION__.length > 0) {
    return __GEO_LENS_VERSION__;
  }

  return '0.0.0';
}
