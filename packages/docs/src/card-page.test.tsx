import { screen, within } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { meta } from './examples/card';
import {
  expectNoAxeViolations,
  openPage,
  openTab,
  rowNames,
} from './page-test-utils';

beforeEach(() => {
  window.location.hash = '';
});

test('card 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  openPage('card');
  expect(
    screen.getByRole('heading', { level: 1, name: 'card' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
});

test('props 표가 Root·Thumbnail·Title·나머지 순서로 있고 기본값을 적는다', () => {
  openPage('card');
  const root = screen.getByRole('table', { name: 'props: Card.Root' });
  expect(rowNames(root)).toEqual(['direction', 'className']);
  expect(
    within(root).getByRole('row', { name: /^direction/ }),
  ).toHaveTextContent("'vertical' | 'horizontal'");
  expect(
    rowNames(screen.getByRole('table', { name: 'props: Card.Thumbnail' })),
  ).toEqual(['src', 'fallbackSrc', 'alt', 'onError', 'className']);
  const title = screen.getByRole('table', { name: 'props: Card.Title' });
  expect(rowNames(title)).toEqual(['as', 'className']);
  expect(within(title).getByRole('row', { name: /^as/ })).toHaveTextContent(
    "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'",
  );
  expect(
    screen.getByRole('table', {
      name: 'props: Card.Content · Card.Description · Card.Footer · Card.Actions',
    }),
  ).toBeInTheDocument();
});

test('미리보기의 카드 제목은 h2 헤딩이고 썸네일은 장식 이미지다', () => {
  openPage('card');
  const preview = screen
    .getByRole('region', { name: '미리보기' })
    .querySelector<HTMLElement>('.docs-preview')!;
  expect(
    within(preview)
      .getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent),
  ).toEqual(['세로 카드', '가로 카드', '썸네일 없는 카드']);
  const images = preview.querySelectorAll('img');
  expect(images).toHaveLength(2);
  images.forEach((image) => expect(image).toHaveAttribute('alt', ''));
  expect(within(preview).queryAllByRole('img')).toHaveLength(0);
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
  openPage('card');
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test('card 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('card');
  await expectNoAxeViolations();
});
