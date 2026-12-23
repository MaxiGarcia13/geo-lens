import { describe, expect, it } from 'vitest';
import {
  desktopDownloadsFromAssets,
  detectDesktopOs,
  downloadHrefForOs,
  fallbackDesktopDownloads,
  latestAssetUrl,
} from '../src/utils/desktop-downloads.js';

describe('desktop downloads', () => {
  it('detects macOS, Windows, and Linux from the user agent', () => {
    expect(detectDesktopOs('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)')).toBe('macos');
    expect(detectDesktopOs('Mozilla/5.0 (Windows NT 10.0; Win64; x64)')).toBe('windows');
    expect(detectDesktopOs('Mozilla/5.0 (X11; Linux x86_64)')).toBe('linux');
    expect(detectDesktopOs('Mozilla/5.0')).toBeNull();
  });

  it('points at latest release assets when they exist', () => {
    const downloads = desktopDownloadsFromAssets([
      'Geo-Lens-darwin-arm64.dmg',
      'Geo-Lens-windows-x64-Setup.exe',
      'Geo-Lens-linux-amd64.AppImage',
    ]);

    expect(downloads.macos).toBe(latestAssetUrl('Geo-Lens-darwin-arm64.dmg'));
    expect(downloadHrefForOs(downloads, 'windows')).toBe(
      latestAssetUrl('Geo-Lens-windows-x64-Setup.exe'),
    );
    expect(downloadHrefForOs(downloads, null)).toBe(downloads.fallback);
  });

  it('falls back to the latest release page when no assets exist', () => {
    expect(desktopDownloadsFromAssets([])).toEqual(fallbackDesktopDownloads());
  });
});
