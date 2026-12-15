import { defineConfig } from 'vitest/config';

export default defineConfig({
  define: {
    __GEO_LENS_WORKSPACE_ROOT__: JSON.stringify('/tmp/geo-lens'),
  },
  test: {
    include: ['tests/**/*.test.ts'],
  },
});
