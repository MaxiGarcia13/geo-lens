import { fileURLToPath } from 'node:url';
import { eslintConfig } from '@maxigarcia/eslint-config';

const cssConfigPath = fileURLToPath(
  new URL('../ui/src/styles/index.css', import.meta.url),
);

export default eslintConfig(
  {
    typescript: true,
    react: true,
    tailwindcss: true,
  },
  {
    settings: {
      tailwindcss: {
        cssConfigPath,
      },
    },
    ignores: [
      'node_modules',
      'dist',
      '.turbo',
    ],
  },
);
