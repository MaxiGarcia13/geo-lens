import { spawnSync } from 'node:child_process';
import { chmodSync, copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const mcpRoot = path.resolve(scriptDir, '..');
const repoRoot = path.resolve(mcpRoot, '../..');
const desktopRoot = path.join(repoRoot, 'apps/desktop');
const sidecarDir = path.join(mcpRoot, 'dist-sidecar');
const bundledScriptPath = path.join(sidecarDir, 'geo-lens-mcp.mjs');
const seaConfigPath = path.join(sidecarDir, 'sea-config.json');

const mcpRequire = createRequire(path.join(mcpRoot, 'package.json'));
const dbRequire = createRequire(path.join(repoRoot, 'packages/db/package.json'));

await bundleMcpScript();
const executablePath = buildSeaExecutable();
copyTauriSidecar(executablePath);

async function bundleMcpScript() {
  mkdirSync(sidecarDir, { recursive: true });
  const mcpPackage = JSON.parse(readFileSync(path.join(mcpRoot, 'package.json'), 'utf8'));

  await esbuild.build({
    absWorkingDir: mcpRoot,
    entryPoints: ['src/index.ts'],
    outfile: bundledScriptPath,
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node26',
    sourcemap: false,
    legalComments: 'none',
    define: {
      __GEO_LENS_VERSION__: JSON.stringify(mcpPackage.version),
    },
    banner: {
      js: [
        'import { createRequire as __geoLensCreateRequire } from "node:module";',
        'import { fileURLToPath as __geoLensFileURLToPath } from "node:url";',
        'import { dirname as __geoLensDirname } from "node:path";',
        'const require = __geoLensCreateRequire(import.meta.url);',
        'const __filename = __geoLensFileURLToPath(import.meta.url);',
        'const __dirname = __geoLensDirname(__filename);',
      ].join('\n'),
    },
  });
}

function buildSeaExecutable() {
  const nativeName = nativeBindingFileName();
  const outputName = process.platform === 'win32'
    ? 'geo-lens-mcp.exe'
    : 'geo-lens-mcp';
  const outputPath = path.join(sidecarDir, outputName);

  writeFileSync(seaConfigPath, `${JSON.stringify({
    main: bundledScriptPath,
    mainFormat: 'module',
    output: outputPath,
    disableExperimentalSEAWarning: true,
    useCodeCache: true,
    assets: {
      'sql-wasm.wasm': resolveSqlWasmPath(),
      [nativeName]: resolveNativeBindingPath(nativeName),
    },
  }, null, 2)}\n`);

  run(process.execPath, ['--build-sea', seaConfigPath], sidecarDir);

  if (process.platform === 'darwin') {
    run('codesign', ['--sign', '-', '--force', outputPath], sidecarDir);
  }

  if (process.platform !== 'win32') {
    chmodSync(outputPath, 0o755);
  }

  return outputPath;
}

function copyTauriSidecar(executablePath) {
  const triple = hostTargetTriple();
  const sidecarName = process.platform === 'win32'
    ? `geo-lens-mcp-${triple}.exe`
    : `geo-lens-mcp-${triple}`;
  const binariesDir = path.join(desktopRoot, 'src-tauri/binaries');
  mkdirSync(binariesDir, { recursive: true });
  copyFileSync(executablePath, path.join(binariesDir, sidecarName));
}

function resolveSqlWasmPath() {
  return dbRequire.resolve('sql.js/dist/sql-wasm.wasm');
}

function resolveNativeBindingPath(nativeName) {
  const packageName = nativeBindingPackageName();
  const keyringRequire = createRequire(mcpRequire.resolve('@napi-rs/keyring/package.json'));
  return keyringRequire.resolve(`${packageName}/${nativeName}`);
}

function nativeBindingFileName() {
  if (process.platform === 'darwin' && process.arch === 'arm64') {
    return 'keyring.darwin-arm64.node';
  }
  if (process.platform === 'darwin' && process.arch === 'x64') {
    return 'keyring.darwin-x64.node';
  }
  if (process.platform === 'win32' && process.arch === 'x64') {
    return 'keyring.win32-x64-msvc.node';
  }
  if (process.platform === 'linux' && process.arch === 'x64') {
    return 'keyring.linux-x64-gnu.node';
  }

  throw new Error(`Unsupported geo-lens-mcp platform: ${process.platform}-${process.arch}`);
}

function nativeBindingPackageName() {
  if (process.platform === 'darwin' && process.arch === 'arm64') {
    return '@napi-rs/keyring-darwin-arm64';
  }
  if (process.platform === 'darwin' && process.arch === 'x64') {
    return '@napi-rs/keyring-darwin-x64';
  }
  if (process.platform === 'win32' && process.arch === 'x64') {
    return '@napi-rs/keyring-win32-x64-msvc';
  }
  if (process.platform === 'linux' && process.arch === 'x64') {
    return '@napi-rs/keyring-linux-x64-gnu';
  }

  throw new Error(`Unsupported geo-lens-mcp platform: ${process.platform}-${process.arch}`);
}

function hostTargetTriple() {
  const rustc = spawnSync('rustc', ['--print', 'host-tuple'], { encoding: 'utf8' });
  if (rustc.status === 0) {
    const triple = rustc.stdout.trim();
    if (triple.length > 0) {
      return triple;
    }
  }

  if (process.platform === 'darwin' && process.arch === 'arm64') {
    return 'aarch64-apple-darwin';
  }
  if (process.platform === 'darwin' && process.arch === 'x64') {
    return 'x86_64-apple-darwin';
  }
  if (process.platform === 'win32' && process.arch === 'x64') {
    return 'x86_64-pc-windows-msvc';
  }
  if (process.platform === 'linux' && process.arch === 'x64') {
    return 'x86_64-unknown-linux-gnu';
  }

  throw new Error(`Could not resolve Rust target triple for ${process.platform}-${process.arch}`);
}

function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: 'inherit',
  });
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} failed`);
  }
}
