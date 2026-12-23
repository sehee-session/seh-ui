import { screen, within } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { meta } from './examples/visually-hidden';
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

test('visually-hidden 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  openPage('visually-hidden');
  expect(
    screen.getByRole('heading', { level: 1, name: 'visually-hidden' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
});

test('props 표가 children과 className 순서로 있다', () => {
  openPage('visually-hidden');
  expect(rowNames(screen.getByRole('table', { name: 'props' }))).toEqual([
    'children',
    'className',
  ]);
});

test('숨긴 글자가 입력칸과 아이콘 버튼의 이름이 된다', () => {
  openPage('visually-hidden');
  const textbox = within(preview()).getByRole('textbox', { name: '제목' });
  expect(textbox).toHaveAttribute('placeholder', '라벨은 화면에 안 보여요');
  const button = within(preview()).getByRole('button', { name: '닫기' });
  expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  expect(button).toHaveTextContent('닫기');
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
  openPage('visually-hidden');
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
});

test('visually-hidden 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('visually-hidden');
  await expectNoAxeViolations();
});
