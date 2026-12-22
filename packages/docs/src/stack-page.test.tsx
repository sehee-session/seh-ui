import { screen, within } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { expectNoAxeViolations, openPage, rowNames } from './page-test-utils';

beforeEach(() => {
  window.location.hash = '';
});

test('stack 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  openPage('stack');
  expect(
    screen.getByRole('heading', { level: 1, name: 'stack' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았습니다.')).toBeNull();
});

test('props 표가 gap, divider, className 순서이고 기본값을 적는다', () => {
  openPage('stack');
  const table = screen.getByRole('table', { name: 'props' });
  expect(rowNames(table)).toEqual(['gap', 'divider', 'className']);
  expect(within(table).getByRole('row', { name: /^gap/ })).toHaveTextContent(
    "'md'",
  );
  expect(
    within(table).getByRole('row', { name: /^divider/ }),
  ).toHaveTextContent('false');
});

test('미리보기의 구분선은 보조 기술에서 숨긴다', () => {
  openPage('stack');
  const preview = screen.getByRole('region', { name: '미리보기' });
  expect(within(preview).queryByRole('separator')).toBeNull();
  expect(preview.querySelectorAll('[role="none"]')).toHaveLength(4);
});

test('stack 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('stack');
  await expectNoAxeViolations();
});
