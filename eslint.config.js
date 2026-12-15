import { eslintConfig } from '@maxigarcia/eslint-config';

export default eslintConfig({
  typescript: true,
  react: true,
  formatters: true,
  ignores: [
    '**/dist/**',
    '**/.turbo/**',
    '**/node_modules/**',
    'apps/desktop/src-tauri/**',
  ],
});
