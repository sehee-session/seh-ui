import { screen, within } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { meta } from './examples/divider';
import {
  expectNoAxeViolations,
  openPage,
  openTab,
  rowNames,
} from './page-test-utils';

beforeEach(() => {
  window.location.hash = '';
});

test('divider 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  openPage('divider');
  expect(
    screen.getByRole('heading', { level: 1, name: 'divider' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
});

test('props 표가 orientation, decorative, className 순서이고 기본값을 적는다', () => {
  openPage('divider');
  const table = screen.getByRole('table', { name: 'props' });
  expect(rowNames(table)).toEqual(['orientation', 'decorative', 'className']);
  expect(
    within(table).getByRole('row', { name: /^orientation/ }),
  ).toHaveTextContent("'horizontal' | 'vertical'");
  expect(
    within(table).getByRole('row', { name: /^decorative/ }),
  ).toHaveTextContent('false');
});

test('미리보기에서 의미 있는 선은 separator이고 decorative 선은 role none이다', () => {
  openPage('divider');
  const preview = screen.getByRole('region', { name: '미리보기' });
  const separators = within(preview).getAllByRole('separator');
  expect(separators).toHaveLength(2);
  expect(separators.map((separator) => separator.tagName)).toEqual([
    'HR',
    'DIV',
  ]);
  expect(separators[1]).toHaveAttribute('aria-orientation', 'vertical');
  const decorative = preview.querySelectorAll('[role="none"]');
  expect(decorative).toHaveLength(2);
  expect([...decorative].map((element) => element.tagName)).toEqual([
    'HR',
    'DIV',
  ]);
  decorative.forEach((element) =>
    expect(element).not.toHaveAttribute('aria-orientation'),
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
  openPage('divider');
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test('divider 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('divider');
  await expectNoAxeViolations();
});
