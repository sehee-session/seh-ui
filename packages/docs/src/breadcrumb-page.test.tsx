import { screen, within } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { meta } from './examples/breadcrumb';
import {
  expectNoAxeViolations,
  openPage,
  openTab,
  rowNames,
} from './page-test-utils';

beforeEach(() => {
  window.location.hash = '';
});

test('breadcrumb 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  openPage('breadcrumb');
  expect(
    screen.getByRole('heading', { level: 1, name: 'breadcrumb' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
});

test('props 표가 Root와 나머지 부분으로 나뉘어 있고 Root는 aria-label 기본값을 적는다', () => {
  openPage('breadcrumb');
  const root = screen.getByRole('table', { name: 'props: Breadcrumb.Root' });
  expect(rowNames(root)).toEqual(['aria-label', 'listClassName', 'className']);
  expect(
    within(root).getByRole('row', { name: /^aria-label/ }),
  ).toHaveTextContent("'현재 위치'");
  expect(
    rowNames(
      screen.getByRole('table', {
        name: 'props: Breadcrumb.Item · Breadcrumb.Link · Breadcrumb.Page',
      }),
    ),
  ).toEqual(['className']);
});

test('미리보기의 nav는 기본 이름을 갖고 현재 페이지는 링크가 아닌 aria-current 하나다', () => {
  openPage('breadcrumb');
  const preview = screen.getByRole('region', { name: '미리보기' });
  const nav = within(preview).getByRole('navigation', { name: '현재 위치' });
  expect(within(nav).getAllByRole('listitem')).toHaveLength(3);
  expect(
    within(nav)
      .getAllByRole('link')
      .map((link) => link.textContent),
  ).toEqual(['홈', '컴포넌트']);
  const current = nav.querySelectorAll('[aria-current]');
  expect(current).toHaveLength(1);
  expect(current[0]).toHaveAttribute('aria-current', 'page');
  expect(current[0].tagName).toBe('SPAN');
  expect(current[0]).toHaveTextContent('Breadcrumb');
  expect(current[0]).not.toHaveAttribute('tabindex');
  expect(nav.querySelectorAll('a, button, [tabindex]')).toHaveLength(2);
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
  openPage('breadcrumb');
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test('breadcrumb 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('breadcrumb');
  await expectNoAxeViolations();
});
