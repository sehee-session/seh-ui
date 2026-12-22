import { screen, waitFor } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { expectNoAxeViolations, openPage } from './page-test-utils';

beforeEach(() => {
  window.location.hash = '';
});

test('하이라이트 전에는 평문이고, 준비되면 토큰 색이 적용되며 원문은 그대로다', async () => {
  openPage('button');
  const region = screen.getByRole('region', { name: 'button 소스 코드' });
  const plain = region.textContent;
  expect(region.querySelector('.docs-token')).toBeNull();
  expect(plain).toContain('import');

  await waitFor(() => {
    expect(region.querySelector('.docs-token')).not.toBeNull();
  });
  const token = region.querySelector<HTMLElement>('.docs-token');
  expect(token?.style.getPropertyValue('--docs-token-light')).toMatch(/^#/);
  expect(token?.style.getPropertyValue('--docs-token-dark')).toMatch(/^#/);
  expect(region.textContent).toBe(plain);
});

test('소스 코드 영역은 키보드로 스크롤할 수 있다', () => {
  openPage('button');
  const region = screen.getByRole('region', { name: 'button 소스 코드' });
  expect(region.tagName).toBe('PRE');
  expect(region).toHaveAttribute('tabindex', '0');
});

test('하이라이트를 입힌 페이지가 라이트와 다크 모두 axe를 통과한다', async () => {
  openPage('button');
  const region = screen.getByRole('region', { name: 'button 소스 코드' });
  await waitFor(() => {
    expect(region.querySelector('.docs-token')).not.toBeNull();
  });
  await expectNoAxeViolations();
});
