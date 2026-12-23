import { act, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { meta } from './examples/button';
import { openTab } from './page-test-utils';

const open = () => {
  window.location.hash = '#/button';
  return render(<App />);
};

beforeEach(() => {
  window.location.hash = '';
});

test('button 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'button' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
  expect(
    screen.getAllByText(/buttonClassName을 따로 내보내는 이유/),
  ).not.toHaveLength(0);
});

test('props 표의 이름은 Button이 받는 props와 같고 variant·size 값을 모두 적는다', () => {
  open();
  const table = screen.getByRole('table', { name: 'props' });
  const names = within(table)
    .getAllByRole('rowheader')
    .map((cell) => cell.textContent);
  expect(names).toEqual(['variant', 'size', 'type', 'className', 'disabled']);
  const variantRow = within(table).getByRole('row', { name: /^variant/ });
  for (const value of [
    'primary',
    'neutral',
    'secondary',
    'ghost',
    'danger',
    'icon',
  ]) {
    expect(variantRow).toHaveTextContent(`'${value}'`);
  }
  expect(within(table).getByRole('row', { name: /^size/ })).toHaveTextContent(
    "'sm' | 'md' | 'lg'",
  );
});

test('접근성 항목마다 확인 수준이 있고 세 영역이 모두 채워져 있다', () => {
  expect(meta.a11y?.keyboard?.length).toBeGreaterThan(0);
  expect(meta.a11y?.screenReader?.length).toBeGreaterThan(0);
  expect(meta.a11y?.contrast?.length).toBeGreaterThan(0);
  const items = Object.values(meta.a11y ?? {}).flat();
  items.forEach(({ level }) =>
    expect(['auto', 'manual', 'none']).toContain(level),
  );
  open();
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
});

test('button 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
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
