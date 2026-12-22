import { act, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { meta } from './examples/badge';

const open = () => {
  window.location.hash = '#/badge';
  return render(<App />);
};

const rowNames = (table: HTMLElement) =>
  within(table)
    .getAllByRole('rowheader')
    .map((cell) => cell.textContent);

beforeEach(() => {
  window.location.hash = '';
});

test('badge 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'badge' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았습니다.')).toBeNull();
  expect(screen.getAllByText(/눌리지 않는 표시입니다/)).not.toHaveLength(0);
});

test('props 표가 Badge의 props를 순서대로 적고 variant·size는 값을 적는다', () => {
  open();
  const table = screen.getByRole('table', { name: 'props' });
  expect(rowNames(table)).toEqual(['variant', 'size', 'children', 'className']);
  expect(
    within(table).getByRole('row', { name: /^variant/ }),
  ).toHaveTextContent(
    "'neutral' | 'accent' | 'success' | 'warning' | 'danger'",
  );
  expect(within(table).getByRole('row', { name: /^size/ })).toHaveTextContent(
    "'sm' | 'md'",
  );
});

test('미리보기는 크기마다 다섯 variant를 role 없는 글자로 보여 준다', () => {
  open();
  const preview = screen
    .getByRole('region', { name: '미리보기' })
    .querySelector<HTMLElement>('.docs-preview') as HTMLElement;
  ['neutral', 'accent', 'success', 'warning', 'danger'].forEach((variant) => {
    const badges = within(preview).getAllByText(variant);
    expect(badges).toHaveLength(2);
    badges.forEach((badge) => {
      expect(badge.tagName).toBe('SPAN');
      expect(badge).not.toHaveAttribute('role');
      expect(badge).not.toHaveAttribute('aria-live');
    });
  });
  expect(within(preview).queryByRole('status')).toBeNull();
});

test('접근성 항목마다 확인 수준이 있고 세 영역이 모두 채워져 있다', () => {
  expect(meta.a11y?.keyboard?.length).toBeGreaterThan(0);
  expect(meta.a11y?.screenReader?.length).toBeGreaterThan(0);
  expect(meta.a11y?.contrast?.length).toBeGreaterThan(0);
  Object.values(meta.a11y ?? {})
    .flat()
    .forEach(({ level }) =>
      expect(['auto', 'manual', 'none']).toContain(level),
    );
  open();
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test(
  'badge 페이지는 라이트·다크 모두 axe 위반이 없다',
  { timeout: 30000 },
  async () => {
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
  },
);
