import { act, fireEvent, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { meta } from './examples/checkbox';
import { keyboardTable, openTab } from './page-test-utils';

const open = () => {
  window.location.hash = '#/checkbox';
  return render(<App />);
};

const preview = () => screen.getByRole('region', { name: '미리보기' });

const box = (name: string) =>
  within(preview()).getByRole('checkbox', { name }) as HTMLInputElement;

beforeEach(() => {
  window.location.hash = '';
});

test('checkbox 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'checkbox' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
  expect(screen.getAllByText(/appearance: none/)).not.toHaveLength(0);
});

test('props 표의 이름이 컴포넌트 props와 같고 키보드 표에 Space가 있다', () => {
  open();
  const names = (table: HTMLElement) =>
    within(table)
      .getAllByRole('rowheader')
      .map((cell) => cell.textContent);
  expect(names(screen.getByRole('table', { name: 'props' }))).toEqual([
    'indeterminate',
    'children',
    'checked',
    'defaultChecked',
    'onChange',
    'disabled',
    'aria-invalid',
    'className',
  ]);
  expect(names(keyboardTable())).toEqual(['Tab', 'Space']);
});

test('"과일 전체"는 일부 선택이면 indeterminate이고 누르면 모두 선택, 다시 누르면 모두 해제된다', () => {
  open();
  const all = box('과일 전체');
  expect(all.indeterminate).toBe(true);
  expect(all.checked).toBe(false);
  expect(box('사과').checked).toBe(true);
  fireEvent.click(all);
  expect(all.indeterminate).toBe(false);
  expect(all.checked).toBe(true);
  expect(box('바나나').checked).toBe(true);
  fireEvent.click(all);
  expect(all.checked).toBe(false);
  expect(box('포도').checked).toBe(false);
  fireEvent.click(box('바나나'));
  expect(all.indeterminate).toBe(true);
});

test('미리보기의 오류·비활성·라벨 없는 체크박스가 속성으로 알려진다', () => {
  open();
  expect(box('오류')).toBeInvalid();
  expect(box('비활성')).toBeDisabled();
  expect(box('비활성 선택')).toBeChecked();
  expect(box('비활성 일부 선택').indeterminate).toBe(true);
  expect(box('라벨 없는 체크박스')).toBeEnabled();
});

test('접근성 항목마다 확인 수준이 있고 세 영역이 모두 채워져 있다', () => {
  expect(meta.a11y?.keyboard?.length).toBeGreaterThan(0);
  expect(meta.a11y?.screenReader?.length).toBeGreaterThan(0);
  expect(meta.a11y?.contrast?.length).toBeGreaterThan(0);
  [...Object.values(meta.a11y ?? {}).flat(), ...(meta.keyTable ?? [])].forEach(
    ({ level }) => expect(['auto', 'manual', 'none']).toContain(level),
  );
  open();
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test('checkbox 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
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
