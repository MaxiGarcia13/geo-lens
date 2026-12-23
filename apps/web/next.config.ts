import type { NextConfig } from 'next';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

interface WebpackResolveData {
  request: string;
  context: string;
}

interface WebpackNormalModuleFactory {
  hooks: {
    beforeResolve: {
      tap: (
        name: string,
        handler: (resolveData: WebpackResolveData) => void,
      ) => void;
    };
  };
}

interface WebpackCompiler {
  hooks: {
    normalModuleFactory: {
      tap: (
        name: string,
        handler: (factory: WebpackNormalModuleFactory) => void,
      ) => void;
    };
  };
}

interface WebpackConfig {
  resolve: {
    extensionAlias?: Record<string, string[]>;
  };
  plugins: Array<{ apply: (compiler: WebpackCompiler) => void }>;
}

const nextConfig: NextConfig = {
  agentRules: false,
  transpilePackages: [
    '@geo-lens/ui',
    '@geo-lens/auditor',
    '@geo-lens/analysis',
    '@geo-lens/shared',
  ],
  webpack: (config) => {
    const webpackConfig = config as WebpackConfig;
    webpackConfig.resolve.extensionAlias = {
      '.js': ['.ts', '.tsx', '.js'],
    };
    webpackConfig.plugins.push({
      apply(compiler) {
        compiler.hooks.normalModuleFactory.tap('GeoLensHashImports', (factory) => {
          factory.hooks.beforeResolve.tap('GeoLensHashImports', (resolveData) => {
            if (!resolveData?.request.startsWith('#/')) {
              return;
            }

            const resolved = resolveHashImport(resolveData.context, resolveData.request);
            if (resolved) {
              resolveData.request = resolved;
            }
          });
        });
      },
    });
    return config;
  },
};

export default nextConfig;

function resolveHashImport(issuerDirectory: string, request: string): string | undefined {
  const packageRoot = findPackageImportsRoot(issuerDirectory);
  if (!packageRoot) {
    return undefined;
  }

  const mappedPath = path.join(packageRoot, 'src', request.slice(2));
  return resolveExistingModule(mappedPath);
}

function findPackageImportsRoot(startDirectory: string): string | undefined {
  let currentDirectory = startDirectory;

  while (true) {
    const packageJsonPath = path.join(currentDirectory, 'package.json');
    if (existsSync(packageJsonPath)) {
      const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf8')) as {
        imports?: Record<string, string>;
      };
      if (packageJson.imports?.['#/*']) {
        return currentDirectory;
      }
    }

    const parentDirectory = path.dirname(currentDirectory);
    if (parentDirectory === currentDirectory) {
      return undefined;
    }
    currentDirectory = parentDirectory;
  }
}

function resolveExistingModule(mappedPath: string): string | undefined {
  const withoutJs = mappedPath.replace(/\.js$/, '');
  const candidates = [
    `${withoutJs}.ts`,
    `${withoutJs}.tsx`,
    mappedPath,
    withoutJs,
  ];

  return candidates.find((candidate) => existsSync(candidate));
}
