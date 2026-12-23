import { render, screen } from '@testing-library/react';
import { Appbar } from '@seh-ui/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { meta } from './examples/appbar';
import {
  expectNoAxeViolations,
  openPage,
  openTab,
  rowNames,
} from './page-test-utils';

beforeEach(() => {
  window.location.hash = '';
});

test('appbar 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  openPage('appbar');
  expect(
    screen.getByRole('heading', { level: 1, name: 'appbar' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
});

test('props 표가 Root와 나머지 부분으로 나뉘어 있다', () => {
  openPage('appbar');
  expect(
    rowNames(screen.getByRole('table', { name: 'props: Appbar.Root' })),
  ).toEqual(['hideOnScroll', 'className']);
  expect(
    rowNames(
      screen.getByRole('table', {
        name: 'props: Appbar.Leading · Appbar.Title · Appbar.Actions',
      }),
    ),
  ).toEqual(['className']);
});

test('미리보기의 앱바는 article 안에 있어 banner가 중복되지 않는다', async () => {
  openPage('appbar');
  const preview = screen.getByRole('region', { name: '미리보기' });
  const headers = preview.querySelectorAll('header');
  expect(headers).toHaveLength(2);
  headers.forEach((header) => expect(header.closest('article')).not.toBeNull());
  const result = await axe.run(document.body, {
    runOnly: ['landmark-no-duplicate-banner', 'landmark-banner-is-top-level'],
  });
  expect(result.violations).toEqual([]);
  expect(result.passes.map(({ id }) => id)).toContain(
    'landmark-no-duplicate-banner',
  );
});

test('앱바를 body 바로 아래에 두면 banner 랜드마크다', async () => {
  const { container } = render(<Appbar.Root>내용</Appbar.Root>);
  expect(container.querySelector('header')).toBe(container.firstElementChild);
  const result = await axe.run(container, {
    runOnly: ['landmark-banner-is-top-level'],
  });
  expect(result.passes.length + result.incomplete.length).toBeGreaterThan(0);
  expect(result.violations).toEqual([]);
});

test('긴 제목은 DOM에 전체가 남아 있다', () => {
  openPage('appbar');
  expect(
    screen.getByText('모바일에서는 길어서 말줄임으로 보이는 아주 긴 제목'),
  ).toBeInTheDocument();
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
  openPage('appbar');
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test('appbar 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('appbar');
  await expectNoAxeViolations();
});
