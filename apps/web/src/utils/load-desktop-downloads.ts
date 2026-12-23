import type { DesktopDownloads } from '#/utils/desktop-downloads.js';
import {
  desktopDownloadsFromAssets,
  fallbackDesktopDownloads,
  GITHUB_LATEST_RELEASE_API_URL,
} from '#/utils/desktop-downloads.js';

interface GitHubReleaseAsset {
  name?: string;
}

interface GitHubReleaseResponse {
  assets?: GitHubReleaseAsset[];
}

export async function loadDesktopDownloads(): Promise<DesktopDownloads> {
  try {
    const response = await fetch(GITHUB_LATEST_RELEASE_API_URL, {
      headers: {
        Accept: 'application/vnd.github+json',
      },
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      return fallbackDesktopDownloads();
    }

    const release = await response.json() as GitHubReleaseResponse;
    const assetNames = (release.assets ?? [])
      .map((asset) => asset.name)
      .filter((name): name is string => typeof name === 'string' && name.length > 0);

    if (assetNames.length === 0) {
      return fallbackDesktopDownloads();
    }

    return desktopDownloadsFromAssets(assetNames);
  } catch {
    return fallbackDesktopDownloads();
  }
}
