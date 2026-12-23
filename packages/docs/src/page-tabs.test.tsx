import { act, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, test } from 'vitest';

import { expectNoAxeViolations, openPage, openTab } from './page-test-utils';

beforeEach(() => {
  window.location.hash = '';
});

afterEach(() => {
  document.documentElement.dataset.theme = 'light';
});

const tabs = () =>
  within(screen.getByRole('tablist', { name: / 문서$/ })).getAllByRole('tab');

const goTo = (name: string) =>
  act(async () => {
    window.location.hash = `#/${name}`;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

test('미리보기·토큰·접근성 탭이 있고 미리보기가 기본이다', () => {
  openPage('button');

  expect(tabs().map((tab) => tab.textContent)).toEqual([
    '미리보기',
    '토큰',
    '접근성',
  ]);
  expect(tabs()[0]).toHaveAttribute('aria-selected', 'true');
  expect(screen.queryByRole('table', { name: '키보드 동작' })).toBeNull();
});

test('키보드 동작 표는 접근성 탭에 있다', () => {
  openPage('accordion');
  openTab('접근성');

  expect(
    screen.getByRole('table', { name: '키보드 동작' }),
  ).toBeInTheDocument();
  expect(screen.queryByRole('table', { name: /^props/ })).toBeNull();
});

test('토큰이 없는 페이지는 토큰 탭이 없다', () => {
  openPage('tokens');

  expect(tabs().map((tab) => tab.textContent)).toEqual(['미리보기', '접근성']);
});

test('페이지를 옮기면 미리보기 탭으로 돌아간다', async () => {
  openPage('button');
  openTab('접근성');
  await goTo('divider');

  expect(tabs()[0]).toHaveAttribute('aria-selected', 'true');
});

test.each(['토큰', '접근성'])(
  '%s 탭은 라이트·다크 모두 axe 위반이 없다',
  async (label) => {
    openPage('color-mode-toggle');
    openTab(label);

    await expectNoAxeViolations();
  },
);

test('탭 이름과 겹치는 제목은 화면에서 숨기고 토큰 탭은 목차가 없다', () => {
  openPage('button');
  const hidden = (name: string) =>
    expect(screen.getByRole('heading', { name })).toHaveClass('docs-sr-only');

  hidden('미리보기');
  openTab('접근성');
  hidden('접근성');
  openTab('토큰');
  hidden('사용한 토큰');
  expect(
    screen.queryByRole('navigation', { name: '이 페이지 목차' }),
  ).toBeNull();
});

test('props 표의 칸은 좁은 화면에서 쓸 이름표를 가진다', () => {
  openPage('button');
  const table = screen.getByRole('table', { name: 'props' });
  const labels = within(table)
    .getAllByRole('cell')
    .slice(0, 3)
    .map((cell) => cell.getAttribute('data-label'));

  expect(labels).toEqual(['타입', '기본값', '설명']);
});

test('사용법 문단 없이 props 표만 보여 준다', () => {
  openPage('button');

  expect(screen.queryByRole('heading', { name: '사용법' })).toBeNull();
  expect(screen.queryByText(/^variant="primary":/)).toBeNull();
  expect(screen.getByRole('table', { name: 'props' })).toBeInTheDocument();
});

test('설계 결정 섹션은 없다', () => {
  openPage('button');

  expect(screen.queryByRole('heading', { name: '설계 결정' })).toBeNull();
});
