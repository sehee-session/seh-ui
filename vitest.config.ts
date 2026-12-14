import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { defaultClientConditions } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [vanillaExtractPlugin()],
  resolve: { conditions: ['@seh-ui/source', ...defaultClientConditions] },
  test: {
    environment: 'jsdom',
    pool: 'vmThreads',
    include: ['packages/*/src/**/*.test.{ts,tsx}'],
    setupFiles: ['./packages/react/vitest.setup.ts'],
    restoreMocks: true,
    passWithNoTests: true,
  },
});
