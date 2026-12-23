import { execFileSync } from 'node:child_process';
import process from 'node:process';

const REQUIRED_ASSETS = [
  'Geo-Lens-darwin-arm64.dmg',
  'Geo-Lens-windows-x64-Setup.exe',
  'Geo-Lens-linux-amd64.AppImage',
  'Geo-Lens-linux-amd64.deb',
];

const tag = process.argv[2];
if (!tag) {
  throw new Error('usage: node .github/scripts/release-complete.mjs <tag>');
}

if (releaseComplete(tag)) {
  process.exit(0);
}
process.exit(1);

function releaseComplete(tagName) {
  let raw;
  try {
    raw = execFileSync(
      'gh',
      [
        'release',
        'view',
        tagName,
        '--json',
        'assets,isDraft',
      ],
      { encoding: 'utf8' },
    );
  } catch {
    return false;
  }

  const release = JSON.parse(raw);
  if (release.isDraft) {
    return false;
  }

  const names = new Set(
    (release.assets ?? [])
      .map((asset) => asset.name)
      .filter((name) => typeof name === 'string' && name.length > 0),
  );
  return REQUIRED_ASSETS.every((name) => names.has(name));
}
