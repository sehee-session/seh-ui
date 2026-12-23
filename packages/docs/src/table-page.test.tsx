import { screen, within } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { meta } from './examples/table';
import {
  expectNoAxeViolations,
  openPage,
  openTab,
  rowNames,
} from './page-test-utils';

beforeEach(() => {
  window.location.hash = '';
});

test('table 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  openPage('table');
  expect(
    screen.getByRole('heading', { level: 1, name: 'table' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
});

test('props 표가 Root·Head·나머지 순서로 있고 Head의 scope 기본값을 적는다', () => {
  openPage('table');
  expect(
    rowNames(screen.getByRole('table', { name: 'props: Table.Root' })),
  ).toEqual(['wrapperClassName', 'className']);
  const head = screen.getByRole('table', { name: 'props: Table.Head' });
  expect(rowNames(head)).toEqual(['scope', 'className']);
  expect(within(head).getByRole('row', { name: /^scope/ })).toHaveTextContent(
    "'col' | 'row' | 'colgroup' | 'rowgroup'",
  );
  expect(within(head).getByRole('row', { name: /^scope/ })).toHaveTextContent(
    "'col'",
  );
  expect(
    screen.getByRole('table', {
      name: 'props: Table.Caption · Table.Header · Table.Row · Table.Cell · Table.Body',
    }),
  ).toBeInTheDocument();
});

test('미리보기의 표는 캡션이 이름이고 첫 열이 행 머리글이다', () => {
  openPage('table');
  const preview = screen
    .getByRole('region', { name: '미리보기' })
    .querySelector<HTMLElement>('.docs-preview')!;
  const table = within(preview).getByRole('table', {
    name: '컴포넌트 진행 상황',
  });
  expect(
    within(table)
      .getAllByRole('columnheader')
      .map((cell) => cell.textContent),
  ).toEqual(['이름', '상태']);
  expect(
    within(table)
      .getAllByRole('rowheader')
      .map((cell) => cell.textContent),
  ).toEqual(['Button', 'Dialog', 'Table']);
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
  openPage('table');
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test('table 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('table');
  await expectNoAxeViolations();
});
