import { act, fireEvent, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { meta } from './examples/field';
import { openTab } from './page-test-utils';

const open = () => {
  window.location.hash = '#/field';
  return render(<App />);
};

const preview = () => screen.getByRole('region', { name: '미리보기' });

const email = () =>
  within(preview()).getByRole('textbox', {
    name: '이메일',
  }) as HTMLInputElement;

const names = (table: HTMLElement) =>
  within(table)
    .getAllByRole('rowheader')
    .map((cell) => cell.textContent);

beforeEach(() => {
  window.location.hash = '';
});

test('field 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'field' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
  expect(screen.getAllByText(/useId로 한 번 만들고/)).not.toHaveLength(0);
});

test('props 표가 Root·Label·Control·Description·Error 순서로 있고 이름이 컴포넌트 props와 같다', () => {
  open();
  const table = (title: string) =>
    screen.getByRole('table', { name: `props: Field.${title}` });
  expect(names(table('Root'))).toEqual(['invalid', 'disabled', 'className']);
  expect(names(table('Label'))).toEqual(['htmlFor', 'className']);
  expect(names(table('Control'))).toEqual(['children']);
  expect(names(table('Description'))).toEqual(['id', 'className']);
  expect(names(table('Error'))).toEqual(['id', 'role', 'className']);
});

test('이메일 입력창은 처음에는 도움말만 가지고 @ 없는 글자를 치면 오류 문구와 aria-invalid가 생긴다', () => {
  open();
  expect(email()).toBeValid();
  expect(email()).toHaveAccessibleDescription('로그인에 쓰는 주소예요.');
  expect(within(preview()).queryByRole('alert')).toBeNull();

  fireEvent.change(email(), { target: { value: 'seh' } });
  expect(email()).toBeInvalid();
  expect(within(preview()).getByRole('alert')).toHaveTextContent(
    '올바른 주소가 아니에요.',
  );
  expect(email()).toHaveAccessibleDescription(
    '로그인에 쓰는 주소예요. 올바른 주소가 아니에요.',
  );

  fireEvent.change(email(), { target: { value: 'seh@example.com' } });
  expect(email()).toBeValid();
  expect(within(preview()).queryByRole('alert')).toBeNull();
  expect(email()).toHaveAccessibleDescription('로그인에 쓰는 주소예요.');
});

test('라벨이 입력 요소의 이름이 되고 비활성 Field는 컨트롤을 비활성으로 만든다', () => {
  open();
  expect(
    within(preview()).getByRole('textbox', { name: '소개' }),
  ).toBeEnabled();
  expect(
    within(preview()).getByRole('textbox', { name: '비활성' }),
  ).toBeDisabled();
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
  open();
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test('field 페이지는 오류가 나타난 뒤에도 라이트·다크 모두 axe 위반이 없다', async () => {
  open();
  fireEvent.change(email(), { target: { value: 'seh' } });
  for (const theme of ['light', 'dark']) {
    await act(async () => {
      document.documentElement.dataset.theme = theme;
    });
    const result = await axe.run(document.body, {
      rules: { 'color-contrast': { enabled: false } },
    });
    expect(result.violations.map(({ id }) => id)).toEqual([]);
  }
});
