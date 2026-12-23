import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import process from 'node:process';

const TAG_PREFIX = 'v';
const VERSION_PATTERN = /^\d+\.\d+\.\d+$/;

const current = readCurrentVersion();
const previousTag = latestTag();
const lastSubject = git(['log', '-1', '--pretty=%s']);

if (lastSubject.startsWith(`chore: release ${TAG_PREFIX}`)) {
  writeResult({ release: false });
  process.exit(0);
}

const range = previousTag
  ? `${previousTag}..HEAD`
  : 'HEAD';
const log = git(['log', '--pretty=%s', range]);
if (log.length === 0) {
  writeResult({ release: false });
  process.exit(0);
}

const bump = bumpFromLog(log);
if (bump === 'none') {
  writeResult({ release: false });
  process.exit(0);
}

const next = previousTag
  ? incrementVersion(current, bump)
  : firstReleaseVersion(current, bump);

const tag = `${TAG_PREFIX}${next}`;
if (tagExists(tag)) {
  console.error(`tag ${tag} already exists`);
  writeResult({ release: false });
  process.exit(0);
}

writeResult({
  release: true,
  version: next,
  tag,
});

function readCurrentVersion() {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  if (!VERSION_PATTERN.test(pkg.version)) {
    throw new Error('could not read version from package.json');
  }
  return pkg.version;
}

function latestTag() {
  const tags = git([
    'tag',
    '--sort=-version:refname',
    '-l',
    `${TAG_PREFIX}*`,
  ]);
  return tags.split('\n').find((entry) => entry.length > 0) ?? '';
}

function bumpFromLog(log) {
  let bump = 'none';
  for (const message of log.split('\n')) {
    if (message.length === 0) {
      continue;
    }
    if (/BREAKING CHANGE|^[a-z]+(?:\([^)]*\))?!:/.test(message)) {
      return 'major';
    }
    if (/^feat(?:\([^)]*\))?!?:/.test(message)) {
      bump = 'minor';
      continue;
    }
    if (/^(?:fix|refactor)(?:\([^)]*\))?!?:/.test(message) && bump === 'none') {
      bump = 'patch';
    }
  }
  return bump;
}

function firstReleaseVersion(currentVersion, bump) {
  if (currentVersion !== '0.0.0') {
    return currentVersion;
  }
  if (bump === 'major') {
    return '1.0.0';
  }
  return '0.1.0';
}

function incrementVersion(currentVersion, bump) {
  const [major, minor, patch] = currentVersion.split('.').map(Number);
  if (bump === 'major') {
    return `${major + 1}.0.0`;
  }
  if (bump === 'minor') {
    return `${major}.${minor + 1}.0`;
  }
  return `${major}.${minor}.${patch + 1}`;
}

function tagExists(tag) {
  try {
    git([
      'rev-parse',
      '--verify',
      '--quiet',
      `${tag}^{commit}`,
    ]);
    return true;
  } catch {
    return false;
  }
}

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

function writeResult(result) {
  process.stdout.write(`${JSON.stringify(result)}\n`);
}
