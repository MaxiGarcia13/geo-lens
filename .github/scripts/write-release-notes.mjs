import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import process from 'node:process';

const tag = process.argv[2];
if (!tag) {
  throw new Error('usage: node .github/scripts/write-release-notes.mjs <tag>');
}

const previous = previousTag(tag);
const range = previous
  ? `${previous}..${tag}`
  : tag;
const changelog = git(['log', '--pretty=format:- %s (%h)', range]);
const repo = process.env.GITHUB_REPOSITORY ?? 'MaxiGarcia13/geo-lens';
const downloadBase = `https://github.com/${repo}/releases/download/${tag}`;
const changes = changelog.length > 0
  ? changelog
  : '- No commit messages in this range.';

const notes = [
  '## What\'s Changed',
  '',
  changes,
  '',
  '## Downloads',
  '',
  `- macOS (Apple Silicon): [Geo-Lens-darwin-arm64.dmg](${downloadBase}/Geo-Lens-darwin-arm64.dmg)`,
  `- Windows: [Geo-Lens-windows-x64-Setup.exe](${downloadBase}/Geo-Lens-windows-x64-Setup.exe)`,
  `- Linux AppImage: [Geo-Lens-linux-amd64.AppImage](${downloadBase}/Geo-Lens-linux-amd64.AppImage)`,
  `- Linux deb: [Geo-Lens-linux-amd64.deb](${downloadBase}/Geo-Lens-linux-amd64.deb)`,
  '',
].join('\n');

writeFileSync('release-notes.md', notes);

function previousTag(currentTag) {
  const tags = git([
    'tag',
    '--sort=-version:refname',
    '-l',
    'v*',
  ])
    .split('\n')
    .filter((entry) => entry.length > 0 && entry !== currentTag);
  return tags[0] ?? '';
}

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}
