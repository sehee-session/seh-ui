import { screen, within } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { glyphs } from '../../react/src/icon/glyphs';
import { meta } from './examples/icon';
import {
  expectNoAxeViolations,
  openPage,
  openTab,
  rowNames,
} from './page-test-utils';

beforeEach(() => {
  window.location.hash = '';
});

const preview = () =>
  screen
    .getByRole('region', { name: '미리보기' })
    .querySelector<HTMLElement>('.docs-preview')!;

test('icon 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  openPage('icon');
  expect(
    screen.getByRole('heading', { level: 1, name: 'icon' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
});

test('props 표가 Icon의 props 순서로 있고 글리프 이름을 코드에서 읽어 적는다', () => {
  openPage('icon');
  const table = screen.getByRole('table', { name: 'props' });
  expect(rowNames(table)).toEqual(['icon', 'size', 'label', 'className']);
  const icon = within(table).getByRole('row', { name: /^icon/ });
  Object.keys(glyphs).forEach((name) => expect(icon).toHaveTextContent(name));
  expect(within(table).getByRole('row', { name: /^size/ })).toHaveTextContent(
    "'sm' | 'md' | 'lg'",
  );
});

test('미리보기가 글리프를 하나도 빠짐없이 보여 주고 이름 목록은 장식이다', () => {
  openPage('icon');
  const codes = [...preview().querySelectorAll('code')].map(
    (code) => code.textContent,
  );
  expect(codes).toEqual(Object.keys(glyphs));
});

test('label을 준 아이콘만 이름 있는 그림이고 아이콘 전용 버튼의 이름은 aria-label이다', () => {
  openPage('icon');
  const images = within(preview()).getAllByRole('img');
  expect(images.map((image) => image.getAttribute('aria-label'))).toEqual([
    '경고',
  ]);
  expect(
    within(preview()).getByRole('button', { name: '닫기' }),
  ).toBeInTheDocument();
  expect(
    within(preview()).getByRole('button', { name: '저장' }),
  ).toBeInTheDocument();
  const hidden = preview().querySelectorAll('svg[aria-hidden="true"]');
  expect(hidden.length).toBe(Object.keys(glyphs).length + 7);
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
  openPage('icon');
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test('icon 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('icon');
  await expectNoAxeViolations();
});
