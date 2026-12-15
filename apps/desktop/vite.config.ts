import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { geoLensFetchProxy } from './vite-geo-lens-proxy.js';

const host = process.env.TAURI_DEV_HOST;
const workspaceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    geoLensFetchProxy(),
  ],
  define: {
    __GEO_LENS_WORKSPACE_ROOT__: JSON.stringify(workspaceRoot),
  },
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
    host: host || false,
    hmr: host
      ? {
          protocol: 'ws',
          host,
          port: 1421,
        }
      : undefined,
    watch: {
      ignored: ['**/src-tauri/**'],
    },
  },
  optimizeDeps: {
    include: ['cheerio', 'sql.js'],
  },
  assetsInclude: ['**/*.wasm'],
  envPrefix: ['VITE_', 'TAURI_ENV_'],
  build: {
    sourcemap: Boolean(process.env.TAURI_ENV_DEBUG),
    commonjsOptions: {
      include: [/sql\.js/, /node_modules/],
    },
  },
});
