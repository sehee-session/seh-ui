import { act, render, screen, within } from '@testing-library/react';
import { Progress } from '@seh-ui/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { meta } from './examples/progress';
import { openTab } from './page-test-utils';

const open = () => {
  window.location.hash = '#/progress';
  return render(<App />);
};

const rowNames = (table: HTMLElement) =>
  within(table)
    .getAllByRole('rowheader')
    .map((cell) => cell.textContent);

beforeEach(() => {
  window.location.hash = '';
});

test('progress 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'progress' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
  expect(screen.getAllByText(/불확정 상태예요/)).not.toHaveLength(0);
});

test('props 표가 Progress의 props를 순서대로 적고 size는 값을 적는다', () => {
  open();
  const table = screen.getByRole('table', { name: 'props' });
  expect(rowNames(table)).toEqual([
    'value',
    'max',
    'size',
    'aria-label',
    'className',
  ]);
  expect(within(table).getByRole('row', { name: /^size/ })).toHaveTextContent(
    "'sm' | 'md' | 'lg'",
  );
  expect(within(table).getByRole('row', { name: /^max/ })).toHaveTextContent(
    '100',
  );
});

test('미리보기의 막대가 value·max를 progressbar 속성으로 알리고 불확정은 valuenow가 없다', () => {
  open();
  const preview = screen
    .getByRole('region', { name: '미리보기' })
    .querySelector<HTMLElement>('.docs-preview') as HTMLElement;
  const attrs = (name: string) => {
    const bar = within(preview).getByRole('progressbar', { name });
    return [
      bar.getAttribute('aria-valuemin'),
      bar.getAttribute('aria-valuemax'),
      bar.getAttribute('aria-valuenow'),
    ];
  };
  expect(attrs('작게')).toEqual(['0', '100', '40']);
  expect(attrs('기본')).toEqual(['0', '100', '40']);
  expect(attrs('크게')).toEqual(['0', '10', '7']);
  expect(attrs('불러오는 중')).toEqual(['0', '100', null]);
  expect(
    (
      within(preview).getByRole('progressbar', { name: '크게' })
        .firstElementChild as HTMLElement
    ).style.width,
  ).toBe('70%');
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
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test(
  'progress 페이지는 라이트·다크 모두 axe 위반이 없다',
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

test(
  '이름이 없는 Progress는 axe의 aria-progressbar-name 규칙에 걸린다',
  { timeout: 30000 },
  async () => {
    render(<Progress value={3} />);
    const result = await axe.run(document.body, {
      rules: { 'color-contrast': { enabled: false } },
    });
    expect(result.violations.map(({ id }) => id)).toContain(
      'aria-progressbar-name',
    );
  },
);
