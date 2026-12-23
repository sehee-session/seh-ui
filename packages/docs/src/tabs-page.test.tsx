import { act, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { meta } from './examples/tabs';
import { keyboardTable, openTab } from './page-test-utils';
import tabsSource from '../../react/src/tabs/tabs.tsx?raw';

const open = () => {
  window.location.hash = '#/tabs';
  return render(<App />);
};

const rowNames = (table: HTMLElement) =>
  within(table)
    .getAllByRole('rowheader')
    .map((cell) => cell.textContent);

beforeEach(() => {
  window.location.hash = '';
});

test('tabs 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'tabs' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
  expect(screen.getAllByText(/자동 활성화 방식/)).not.toHaveLength(0);
});

test('props 표가 Root·List·Tab·Panel 순서로 있고 Root는 variant 값과 제어 props를 적는다', () => {
  open();
  const root = screen.getByRole('table', { name: 'props: Tabs.Root' });
  expect(rowNames(root)).toEqual([
    'variant',
    'defaultValue',
    'value',
    'onValueChange',
  ]);
  expect(within(root).getByRole('row', { name: /^variant/ })).toHaveTextContent(
    "'underline' | 'border'",
  );
  expect(
    rowNames(screen.getByRole('table', { name: 'props: Tabs.List' })),
  ).toEqual(['className', 'onKeyDown']);
  expect(
    rowNames(screen.getByRole('table', { name: 'props: Tabs.Tab' })),
  ).toEqual(['value', 'type', 'disabled', 'onClick', 'className']);
  expect(
    rowNames(screen.getByRole('table', { name: 'props: Tabs.Panel' })),
  ).toEqual(['value', 'className']);
});

test('키보드 동작 표의 방향키·Home·End는 컴포넌트 핸들러가 처리하는 키와 같다', () => {
  open();
  const table = keyboardTable();
  const documented = rowNames(table).filter((keys) =>
    /^(Arrow(Left|Right)|Home|End)$/.test(keys ?? ''),
  );
  const handled = [...tabsSource.matchAll(/^\s{2}(\w+): (?:\(|\(\))/gm)]
    .map((match) => match[1])
    .filter((key) => ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key));
  expect(documented.sort()).toEqual(handled.sort());
  expect(documented).toHaveLength(4);
  expect(tabsSource).not.toMatch(/ArrowUp|ArrowDown/);
  expect(rowNames(table)).toContain('ArrowUp, ArrowDown');
});

test('키보드 동작 표의 방향키 설명에 활성화 방식과 비활성 탭 건너뜀이 있다', () => {
  open();
  const table = keyboardTable();
  expect(
    within(table).getByRole('row', { name: /^ArrowRight/ }),
  ).toHaveTextContent('곧바로 선택');
  expect(within(table).getByRole('row', { name: /^Home/ })).toHaveTextContent(
    '비활성이 아닌 첫 탭',
  );
  expect(tabsSource).toMatch(/next\.focus\(\);\s*next\.click\(\)/);
  expect(tabsSource).toContain(':not(:disabled)');
});

test('미리보기의 비활성 탭은 disabled이고 탭마다 tabpanel과 연결된다', () => {
  open();
  const preview = screen.getByRole('region', { name: '미리보기' });
  const list = within(preview).getByRole('tablist', { name: 'underline' });
  const history = within(list).getByRole('tab', { name: '기록' });
  expect(history).toBeDisabled();
  const write = within(list).getByRole('tab', { name: '작성' });
  expect(write).toHaveAttribute('aria-selected', 'true');
  expect(write).toHaveAttribute('tabindex', '0');
  expect(history).toHaveAttribute('tabindex', '-1');
  expect(
    within(preview).getAllByRole('tabpanel', { name: '작성' }),
  ).not.toHaveLength(0);
});

test('접근성 항목마다 확인 수준이 있고 세 영역이 모두 채워져 있다', () => {
  expect(meta.a11y?.keyboard?.length).toBeGreaterThan(0);
  expect(meta.a11y?.screenReader?.length).toBeGreaterThan(0);
  expect(meta.a11y?.contrast?.length).toBeGreaterThan(0);
  const items = [
    ...Object.values(meta.a11y ?? {}).flat(),
    ...(meta.keyTable ?? []),
  ];
  items.forEach(({ level }) =>
    expect(['auto', 'manual', 'none']).toContain(level),
  );
  open();
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test('tabs 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  open();
  for (const theme of ['light', 'dark']) {
    await act(async () => {
      document.documentElement.dataset.theme = theme;
    });
    const result = await axe.run(document.body, {
      rules: { 'color-contrast': { enabled: false } },
    });
    expect(result.violations.map(({ id }) => id)).toEqual([]);
  }
});
