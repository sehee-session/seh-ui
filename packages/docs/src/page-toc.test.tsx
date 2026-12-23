import { act, fireEvent, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { expectNoAxeViolations, openPage } from './page-test-utils';
import { getSections } from './page-sections';

const scrollIntoView = vi.fn();

beforeEach(() => {
  window.location.hash = '';
  scrollIntoView.mockClear();
  Element.prototype.scrollIntoView = scrollIntoView;
});

afterEach(() => {
  document.documentElement.dataset.theme = 'light';
});

const getToc = () => screen.getByRole('navigation', { name: '이 페이지 목차' });

test('섹션 제목이 순서대로 목차가 되고 접근성 하위 제목은 한 단계 들어간다', () => {
  openPage('button');
  const links = within(getToc()).getAllByRole('link');
  expect(links.map((link) => link.textContent)).toEqual([
    '미리보기',
    '소스 코드',
    '사용법',
    '사용한 토큰',
    '설계 결정',
    '접근성',
    '키보드',
    '스크린 리더',
    '색 대비',
  ]);
  links.forEach((link) => {
    expect(
      document.getElementById((link as HTMLAnchorElement).hash.slice(1)),
    ).not.toBeNull();
  });
});

test('사용법이 없는 페이지는 목차에서도 사용법을 뺀다', () => {
  expect(getSections().map(({ label }) => label)).not.toContain('사용법');
  expect(getSections({ usage: ['a'] }).map(({ label }) => label)).toContain(
    '사용법',
  );
});

test('목차 링크를 누르면 해시 라우팅을 바꾸지 않고 그 제목으로 스크롤하고 포커스한다', () => {
  openPage('button');
  const before = window.location.hash;
  fireEvent.click(within(getToc()).getByRole('link', { name: '색 대비' }));
  const heading = screen.getByRole('heading', { level: 3, name: '색 대비' });
  expect(window.location.hash).toBe(before);
  expect(window.location.hash).toBe('#/button');
  expect(scrollIntoView).toHaveBeenCalledTimes(1);
  expect(scrollIntoView.mock.contexts[0]).toBe(heading);
  expect(heading).toHaveFocus();
  expect(
    screen.getByRole('heading', { level: 1, name: 'button' }),
  ).toBeInTheDocument();
});

test('누른 항목이 aria-current="location"이고 하나뿐이다', () => {
  openPage('button');
  const toc = getToc();
  fireEvent.click(within(toc).getByRole('link', { name: '설계 결정' }));
  expect(within(toc).getByRole('link', { name: '설계 결정' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  expect(toc.querySelectorAll('[aria-current]')).toHaveLength(1);
});

test('페이지를 옮기면 그 페이지 제목으로 목차가 다시 만들어진다', async () => {
  openPage('button');
  await act(async () => {
    window.location.hash = '#/divider';
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
  expect(
    screen.getAllByRole('navigation', { name: '이 페이지 목차' }),
  ).toHaveLength(1);
  expect(
    screen.getByRole('heading', { level: 1, name: 'divider' }),
  ).toBeInTheDocument();
  within(getToc())
    .getAllByRole('link')
    .forEach((link) =>
      expect(
        document.getElementById((link as HTMLAnchorElement).hash.slice(1)),
      ).not.toBeNull(),
    );
});

test('목차가 있는 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('tabs');
  expect(getToc()).toBeInTheDocument();
  await expectNoAxeViolations();
});
