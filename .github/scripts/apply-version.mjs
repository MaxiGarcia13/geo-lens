import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const version = process.argv[2];
if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
  throw new Error('usage: node .github/scripts/apply-version.mjs <semver>');
}

const packageJsonFiles = [
  'package.json',
  ...workspacePackageJsonFiles('apps'),
  ...workspacePackageJsonFiles('packages'),
];

for (const file of packageJsonFiles) {
  const parsed = JSON.parse(readFileSync(file, 'utf8'));
  parsed.version = version;
  writeFileSync(file, `${JSON.stringify(parsed, null, 2)}\n`);
}

writeJsonVersion('apps/desktop/src-tauri/tauri.conf.json', version);
writeCargoVersion('apps/desktop/src-tauri/Cargo.toml', version);

function workspacePackageJsonFiles(directory) {
  return readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(directory, entry.name, 'package.json'));
}

function writeJsonVersion(file, nextVersion) {
  const parsed = JSON.parse(readFileSync(file, 'utf8'));
  parsed.version = nextVersion;
  writeFileSync(file, `${JSON.stringify(parsed, null, 2)}\n`);
}

function writeCargoVersion(file, nextVersion) {
  const current = readFileSync(file, 'utf8');
  const updated = current.replace(
    /^version = "\d+\.\d+\.\d+"/m,
    `version = "${nextVersion}"`,
  );
  if (updated === current && !current.includes(`version = "${nextVersion}"`)) {
    throw new Error(`could not update version in ${file}`);
  }
  writeFileSync(file, updated);
}
