import { act, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { meta } from './examples/spinner';

const open = () => {
  window.location.hash = '#/spinner';
  return render(<App />);
};

const rowNames = (table: HTMLElement) =>
  within(table)
    .getAllByRole('rowheader')
    .map((cell) => cell.textContent);

const preview = () =>
  screen
    .getByRole('region', { name: '미리보기' })
    .querySelector<HTMLElement>('.docs-preview') as HTMLElement;

beforeEach(() => {
  window.location.hash = '';
});

test('spinner 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'spinner' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았습니다.')).toBeNull();
  expect(
    screen.getAllByText(/불러오는 중임을 알리는 도는 원/),
  ).not.toHaveLength(0);
});

test('props 표가 Spinner의 props를 순서대로 적고 size는 값을 적는다', () => {
  open();
  const table = screen.getByRole('table', { name: 'props' });
  expect(rowNames(table)).toEqual([
    'size',
    'label',
    'aria-hidden',
    'className',
  ]);
  expect(within(table).getByRole('row', { name: /^size/ })).toHaveTextContent(
    "'sm' | 'md' | 'lg'",
  );
});

test('미리보기의 Spinner는 status로 상태를 알리고 버튼 안의 것은 알리지 않는다', () => {
  open();
  const statuses = within(preview()).getAllByRole('status');
  expect(statuses.map((status) => status.textContent)).toEqual([
    '불러오는 중',
    '불러오는 중',
    '불러오는 중',
    '불러오는 중',
    '크게 보기',
  ]);
  const buttons = within(preview()).getAllByRole('button');
  expect(buttons).toHaveLength(2);
  expect(buttons[0]).toHaveAccessibleName('저장');
  expect(buttons[1]).toHaveAccessibleName('불러오기');
  buttons.forEach((button) =>
    expect(within(button).queryByRole('status')).toBeNull(),
  );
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
  expect(screen.getAllByText('자동 검사').length).toBeGreaterThan(0);
});

test(
  'spinner 페이지는 라이트·다크 모두 axe 위반이 없다',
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
