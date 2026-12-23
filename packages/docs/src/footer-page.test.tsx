import { screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { meta } from './examples/footer';
import {
  expectNoAxeViolations,
  openPage,
  openTab,
  rowNames,
} from './page-test-utils';

beforeEach(() => {
  window.location.hash = '';
});

test('footer 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  openPage('footer');
  expect(
    screen.getByRole('heading', { level: 1, name: 'footer' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
});

test('props 표가 Links와 나머지 부분으로 나뉘어 있고 Links는 title을 적는다', () => {
  openPage('footer');
  const links = screen.getByRole('table', { name: 'props: Footer.Links' });
  expect(rowNames(links)).toEqual(['title', 'aria-label', 'className']);
  expect(
    rowNames(
      screen.getByRole('table', {
        name: 'props: Footer.Root · Footer.Brand · Footer.Link · Footer.Bottom',
      }),
    ),
  ).toEqual(['className']);
});

test('미리보기의 Links nav는 title을 이름으로 갖고 서로 다르다', () => {
  openPage('footer');
  const preview = screen.getByRole('region', { name: '미리보기' });
  const navs = within(preview).getAllByRole('navigation');
  expect(navs.map((nav) => nav.getAttribute('aria-labelledby'))).not.toContain(
    null,
  );
  expect(
    within(preview).getByRole('navigation', { name: 'seh-ui' }),
  ).toBeInTheDocument();
  expect(
    within(preview).getByRole('navigation', { name: 'heestory' }),
  ).toBeInTheDocument();
});

test('미리보기의 footer는 article 안에 있어 contentinfo가 중복되지 않는다', async () => {
  openPage('footer');
  const preview = screen.getByRole('region', { name: '미리보기' });
  const footers = preview.querySelectorAll('footer');
  expect(footers).toHaveLength(1);
  expect(footers[0].closest('article')).not.toBeNull();
  const result = await axe.run(document.body, {
    runOnly: [
      'landmark-no-duplicate-contentinfo',
      'landmark-contentinfo-is-top-level',
      'landmark-unique',
    ],
  });
  expect(result.violations).toEqual([]);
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
  openPage('footer');
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test('footer 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('footer');
  await expectNoAxeViolations();
});
