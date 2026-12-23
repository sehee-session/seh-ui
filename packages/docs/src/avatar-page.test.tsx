import { screen, within } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { meta } from './examples/avatar';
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

test('avatar 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  openPage('avatar');
  expect(
    screen.getByRole('heading', { level: 1, name: 'avatar' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
});

test('props 표가 Avatar의 props 순서로 있고 size 값과 기본값을 적는다', () => {
  openPage('avatar');
  const table = screen.getByRole('table', { name: 'props' });
  expect(rowNames(table)).toEqual(['name', 'src', 'size', 'className']);
  const size = within(table).getByRole('row', { name: /^size/ });
  expect(size).toHaveTextContent("'sm' | 'md' | 'lg'");
  expect(size).toHaveTextContent("'md'");
});

test('미리보기의 아바타는 모두 name이 이름이고 안쪽 이미지와 이니셜은 스크린 리더에서 빠진다', () => {
  openPage('avatar');
  const avatars = within(preview()).getAllByRole('img');
  expect(avatars.map((avatar) => avatar.getAttribute('aria-label'))).toEqual([
    '희희',
    '희희',
    '희희',
    '희희',
    '희희',
    '희희',
    'sehee',
    '깨진 이미지',
  ]);
  const photos = avatars.flatMap((avatar) => [
    ...avatar.querySelectorAll('img'),
  ]);
  expect(photos).toHaveLength(4);
  photos.forEach((photo) => expect(photo).toHaveAttribute('alt', ''));
  const initials = avatars.flatMap((avatar) => [
    ...avatar.querySelectorAll('span'),
  ]);
  expect(initials.map((initial) => initial.textContent)).toEqual([
    '희',
    '희',
    '희',
    'S',
  ]);
  initials.forEach((initial) =>
    expect(initial).toHaveAttribute('aria-hidden', 'true'),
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
  openPage('avatar');
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test('avatar 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('avatar');
  await expectNoAxeViolations();
});
