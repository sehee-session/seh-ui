import { afterEach, expect, test, vi } from 'vitest';

const loadBase = async () => {
  vi.resetModules();
  const { default: config } = await import('./vite.config');
  return config.base;
};

afterEach(() => {
  vi.unstubAllEnvs();
});

test('DOCS_BASE가 없으면 base는 /이다', async () => {
  vi.stubEnv('DOCS_BASE', '');
  expect(await loadBase()).toBe('/');
});

test('DOCS_BASE를 base로 쓴다', async () => {
  vi.stubEnv('DOCS_BASE', '/seh-ui/');
  expect(await loadBase()).toBe('/seh-ui/');
});
