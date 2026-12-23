import { GITHUB_REPO_URL } from '#/utils/github-url.js';

export const GITHUB_RELEASES_LATEST_URL = `${GITHUB_REPO_URL}/releases/latest`;
export const GITHUB_LATEST_RELEASE_API_URL = 'https://api.github.com/repos/MaxiGarcia13/geo-lens/releases/latest';

export const DESKTOP_DOWNLOAD_ASSETS = {
  macos: 'Geo-Lens-darwin-arm64.dmg',
  windows: 'Geo-Lens-windows-x64-Setup.exe',
  linux: 'Geo-Lens-linux-amd64.AppImage',
} as const;

export type DesktopOs = keyof typeof DESKTOP_DOWNLOAD_ASSETS;

export interface DesktopDownloads {
  macos: string;
  windows: string;
  linux: string;
  fallback: string;
}

export function fallbackDesktopDownloads(): DesktopDownloads {
  return {
    macos: GITHUB_RELEASES_LATEST_URL,
    windows: GITHUB_RELEASES_LATEST_URL,
    linux: GITHUB_RELEASES_LATEST_URL,
    fallback: GITHUB_RELEASES_LATEST_URL,
  };
}

export function desktopDownloadsFromAssets(assetNames: Iterable<string>): DesktopDownloads {
  const names = new Set(assetNames);
  const fallback = fallbackDesktopDownloads();

  return {
    macos: names.has(DESKTOP_DOWNLOAD_ASSETS.macos)
      ? latestAssetUrl(DESKTOP_DOWNLOAD_ASSETS.macos)
      : fallback.macos,
    windows: names.has(DESKTOP_DOWNLOAD_ASSETS.windows)
      ? latestAssetUrl(DESKTOP_DOWNLOAD_ASSETS.windows)
      : fallback.windows,
    linux: names.has(DESKTOP_DOWNLOAD_ASSETS.linux)
      ? latestAssetUrl(DESKTOP_DOWNLOAD_ASSETS.linux)
      : fallback.linux,
    fallback: GITHUB_RELEASES_LATEST_URL,
  };
}

export function latestAssetUrl(assetName: string): string {
  return `${GITHUB_REPO_URL}/releases/latest/download/${assetName}`;
}

export function detectDesktopOs(
  userAgent: string,
  platform = '',
): DesktopOs | null {
  const haystack = `${platform} ${userAgent}`.toLowerCase();

  if (haystack.includes('mac') || haystack.includes('darwin')) {
    return 'macos';
  }
  if (haystack.includes('win')) {
    return 'windows';
  }
  if (haystack.includes('linux') || haystack.includes('x11')) {
    return 'linux';
  }

  return null;
}

export function downloadHrefForOs(
  downloads: DesktopDownloads,
  os: DesktopOs | null,
): string {
  if (!os) {
    return downloads.fallback;
  }
  return downloads[os];
}
