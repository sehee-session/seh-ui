import { fileURLToPath } from 'node:url';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { defaultClientConditions } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [vanillaExtractPlugin()],
  resolve: {
    conditions: ['@seh-ui/source', ...defaultClientConditions],
    alias: {
      '@seh-ui/tokens': fileURLToPath(
        new URL('./packages/tokens/src/index.ts', import.meta.url),
      ),
    },
  },
  test: {
    restoreMocks: true,
    projects: [
      {
        extends: true,
        test: {
          name: 'dom',
          testTimeout: 30000,
          environment: 'jsdom',
          pool: 'vmThreads',
          include: ['packages/*/src/**/*.test.{ts,tsx}'],
          setupFiles: ['./packages/react/vitest.setup.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'node',
          environment: 'node',
          include: ['packages/*/*.test.ts'],
        },
      },
    ],
  },
});
