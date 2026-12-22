import { screen } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { expectNoAxeViolations, openPage } from './page-test-utils';

beforeEach(() => {
  window.location.hash = '';
});

test('소스 코드에 하이라이트가 적용되고 원문은 그대로다', () => {
  openPage('button');
  const region = screen.getByRole('region', { name: 'button 소스 코드' });
  expect(region.querySelector('.docs-token-keyword')).not.toBeNull();
  expect(region.querySelector('.docs-token-string')).not.toBeNull();
  expect(region.textContent).toContain('import');
});

test('소스 코드 영역은 키보드로 스크롤할 수 있다', () => {
  openPage('button');
  const region = screen.getByRole('region', { name: 'button 소스 코드' });
  expect(region.tagName).toBe('PRE');
  expect(region).toHaveAttribute('tabindex', '0');
});

test('하이라이트를 입힌 페이지가 라이트와 다크 모두 axe를 통과한다', async () => {
  openPage('button');
  await expectNoAxeViolations();
});
