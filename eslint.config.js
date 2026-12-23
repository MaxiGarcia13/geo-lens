import { eslintConfig } from '@maxigarcia/eslint-config';

export default eslintConfig({
  typescript: true,
  ignores: [
    '**/dist/**',
    '**/dist-sidecar/**',
    '**/.next/**',
    '**/.turbo/**',
    '**/node_modules/**',
    '**/next-env.d.ts',
    'apps/desktop/src-tauri/**',
  ],
});
