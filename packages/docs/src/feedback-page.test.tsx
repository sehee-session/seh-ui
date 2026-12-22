import { act, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { meta } from './examples/feedback';

const open = () => {
  window.location.hash = '#/feedback';
  return render(<App />);
};

const rowNames = (table: HTMLElement) =>
  within(table)
    .getAllByRole('rowheader')
    .map((cell) => cell.textContent);

beforeEach(() => {
  window.location.hash = '';
});

test('feedback 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'feedback' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았습니다.')).toBeNull();
  expect(screen.getAllByText(/없는 칸은 비어 있는 영역도/)).not.toHaveLength(0);
});

test('props 표가 Feedback의 props를 순서대로 적는다', () => {
  open();
  expect(rowNames(screen.getByRole('table', { name: 'props' }))).toEqual([
    'title',
    'thumbnail',
    'description',
    'action',
    'className',
  ]);
});

test('미리보기는 error·empty·title만 있는 세 가지를 보여 준다', () => {
  open();
  const preview = screen
    .getByRole('region', { name: '미리보기' })
    .querySelector<HTMLElement>('.docs-preview') as HTMLElement;
  expect(
    within(preview).getByText('스토리를 불러오지 못했습니다.'),
  ).toBeInTheDocument();
  expect(
    within(preview).getByRole('button', { name: '다시 시도' }),
  ).toBeInTheDocument();
  expect(
    within(preview).getByRole('link', { name: '스토리 작성하기' }),
  ).toBeInTheDocument();
  expect(
    within(preview).getByText('아직 시리즈가 없습니다.'),
  ).toBeInTheDocument();
  expect(within(preview).queryByRole('heading')).toBeNull();
  expect(within(preview).queryByRole('status')).toBeNull();
  expect(within(preview).queryByRole('alert')).toBeNull();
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
  'feedback 페이지는 라이트·다크 모두 axe 위반이 없다',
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
