import { act, fireEvent, screen, within } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { meta } from './examples/table-of-contents';
import {
  expectNoAxeViolations,
  openPage,
  openTab,
  rowNames,
} from './page-test-utils';

beforeEach(() => {
  window.location.hash = '';
});

test('table-of-contents 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  openPage('table-of-contents');
  expect(
    screen.getByRole('heading', { level: 1, name: 'table-of-contents' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
});

test('props 표가 컴포넌트 props 순서대로 있고 title 기본값을 적는다', () => {
  openPage('table-of-contents');
  const table = screen.getByRole('table', { name: 'props: TableOfContents' });
  expect(rowNames(table)).toEqual([
    'items',
    'title',
    'offset',
    'scrollRef',
    'activeId',
    'onActiveIdChange',
    'className',
  ]);
  expect(within(table).getByRole('row', { name: /^title/ })).toHaveTextContent(
    "'목차'",
  );
});

test('목차 링크를 눌러도 docs 해시 라우팅이 홈으로 돌아가지 않는다', async () => {
  openPage('table-of-contents');
  const preview = screen.getByRole('region', { name: '미리보기' });
  const nav = within(preview).getByRole('navigation', { name: '목차' });
  fireEvent.click(within(nav).getByRole('link', { name: 'FAQ' }));
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 50));
  });
  expect(window.location.hash).toBe('#/table-of-contents');
  expect(
    screen.getByRole('heading', { level: 1, name: 'table-of-contents' }),
  ).toBeInTheDocument();
  expect(within(nav).getByRole('link', { name: 'FAQ' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  expect(nav.querySelectorAll('[aria-current]')).toHaveLength(1);
});

test('미리보기의 스크롤 영역은 키보드로 닿고 이름이 있다', () => {
  openPage('table-of-contents');
  const preview = screen.getByRole('region', { name: '미리보기' });
  const scroller = within(preview).getByRole('region', {
    name: '목차 예제 본문',
  });
  expect(scroller).toHaveAttribute('tabindex', '0');
  expect(scroller.style.overflowY).toBe('auto');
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
  openPage('table-of-contents');
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test('table-of-contents 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('table-of-contents');
  await expectNoAxeViolations();
});
