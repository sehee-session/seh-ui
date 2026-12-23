import { act, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { meta } from './examples/input';
import { openTab } from './page-test-utils';

const open = () => {
  window.location.hash = '#/input';
  return render(<App />);
};

beforeEach(() => {
  window.location.hash = '';
});

test('input 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'input' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
  expect(screen.getAllByText(/border와 underline 두 변형/)).not.toHaveLength(0);
});

test('props 표의 이름은 Input이 받는 props와 같고 variant·size 값을 모두 적는다', () => {
  open();
  const table = screen.getByRole('table', { name: 'props' });
  const names = within(table)
    .getAllByRole('rowheader')
    .map((cell) => cell.textContent);
  expect(names).toEqual([
    'variant',
    'size',
    'className',
    'disabled',
    'aria-invalid',
  ]);
  expect(
    within(table).getByRole('row', { name: /^variant/ }),
  ).toHaveTextContent("'border' | 'underline'");
  expect(within(table).getByRole('row', { name: /^size/ })).toHaveTextContent(
    "'sm' | 'md' | 'lg'",
  );
});

test('미리보기에 오류·비활성 입력창과 Field로 연결된 입력창이 있다', () => {
  open();
  const preview = screen.getByRole('region', { name: '미리보기' });
  expect(
    within(preview).getByRole('textbox', { name: 'underline 오류' }),
  ).toBeInvalid();
  expect(
    within(preview).getByRole('textbox', { name: 'border 비활성' }),
  ).toBeDisabled();
  const field = within(preview).getByRole('textbox', { name: '이메일 (오류)' });
  expect(field).toBeInvalid();
  expect(field).toHaveAccessibleDescription(
    '로그인에 쓰는 주소예요. 올바른 주소가 아니에요.',
  );
  expect(
    within(preview).getByRole('textbox', { name: '이메일 (비활성)' }),
  ).toBeDisabled();
});

test('접근성 항목마다 확인 수준이 있고 세 영역이 모두 채워져 있다', () => {
  expect(meta.a11y?.keyboard?.length).toBeGreaterThan(0);
  expect(meta.a11y?.screenReader?.length).toBeGreaterThan(0);
  expect(meta.a11y?.contrast?.length).toBeGreaterThan(0);
  const items = Object.values(meta.a11y ?? {}).flat();
  items.forEach(({ level }) =>
    expect(['auto', 'manual', 'none']).toContain(level),
  );
  open();
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
});

test('input 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  open();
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
