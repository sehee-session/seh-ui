import { act, fireEvent, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { meta } from './examples/select';
import { keyboardTable, openTab } from './page-test-utils';

const open = () => {
  window.location.hash = '#/select';
  return render(<App />);
};

const rowNames = (table: HTMLElement) =>
  within(table)
    .getAllByRole('rowheader')
    .map((cell) => cell.textContent);

const press = (element: HTMLElement, key: string, init = {}) =>
  fireEvent.keyDown(element, { key, ...init });

const trigger = (name: string) =>
  within(screen.getByRole('region', { name: '미리보기' })).getByRole(
    'combobox',
    { name },
  );

const highlighted = () =>
  screen
    .getAllByRole('option')
    .find((option) => option.hasAttribute('data-highlighted'))?.textContent;

beforeEach(() => {
  window.location.hash = '';
});

test('select 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'select' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
  expect(screen.getAllByText(/role="combobox"인 button/)).not.toHaveLength(0);
});

test('props 표가 Root·Label·Trigger·Popup·Item 순서로 있고 Trigger는 variant·size 값을 적는다', () => {
  open();
  expect(
    rowNames(screen.getByRole('table', { name: 'props: Select.Root' })),
  ).toEqual([
    'items',
    'multiple',
    'defaultValue',
    'value',
    'onValueChange',
    'disabled',
    'children',
  ]);
  expect(
    rowNames(screen.getByRole('table', { name: 'props: Select.Label' })),
  ).toEqual(['onClick', 'className']);
  const triggerTable = screen.getByRole('table', {
    name: 'props: Select.Trigger',
  });
  expect(rowNames(triggerTable)).toEqual([
    'variant',
    'size',
    'placeholder',
    'icon',
    'children',
    'disabled',
    'aria-label',
    'aria-invalid',
    'className',
  ]);
  expect(
    within(triggerTable).getByRole('row', { name: /^variant/ }),
  ).toHaveTextContent("'border' | 'underline'");
  expect(
    within(triggerTable).getByRole('row', { name: /^size/ }),
  ).toHaveTextContent("'sm' | 'md' | 'lg'");
  expect(
    rowNames(screen.getByRole('table', { name: 'props: Select.Popup' })),
  ).toEqual(['aria-label', 'className']);
  expect(
    rowNames(screen.getByRole('table', { name: 'props: Select.Item' })),
  ).toEqual(['value', 'disabled', 'icon', 'onClick', 'className']);
});

test('키보드 동작 표의 열림 상태 이동은 실제 동작과 같다: 열고, 비활성 항목을 건너뛰고, 끝에서 멈추고, Enter로 고른다', () => {
  open();
  const table = keyboardTable();
  expect(
    within(table).getByRole('row', { name: /^ArrowDown, ArrowUp \(열림\)/ }),
  ).toHaveTextContent('끝에서 멈춰요');

  openTab('미리보기');
  const button = trigger('과일');
  press(button, 'ArrowDown');
  expect(button).toHaveAttribute('aria-expanded', 'true');
  expect(highlighted()).toBe('선택 안 함');
  press(button, 'ArrowDown');
  press(button, 'ArrowDown');
  expect(highlighted()).toBe('배');
  press(button, 'ArrowDown');
  expect(highlighted()).toBe('복숭아');
  press(button, 'ArrowDown');
  expect(highlighted()).toBe('복숭아');
  press(button, 'Enter');
  expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(button).toHaveTextContent('복숭아');
});

test('Escape는 값을 바꾸지 않고 닫고, 다중 선택은 Enter로 골라도 열려 있다', () => {
  open();
  const button = trigger('여러 과일');
  press(button, 'ArrowDown');
  press(button, 'Enter');
  expect(button).toHaveAttribute('aria-expanded', 'true');
  expect(button).toHaveTextContent('사과');
  press(button, 'Escape');
  expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(button).toHaveTextContent('사과');
  press(button, 'ArrowDown');
  press(button, 'ArrowUp', { altKey: true });
  expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(button).toHaveTextContent('사과');
});

test('키보드 동작 표에 적은 키가 빠지지 않았다', () => {
  open();
  expect(rowNames(keyboardTable())).toEqual([
    'Tab',
    'ArrowDown, ArrowUp (닫힘)',
    'Enter, Space (닫힘)',
    'Home, End (닫힘)',
    'ArrowDown, ArrowUp (열림)',
    'Home, End (열림)',
    'Enter, Space (열림)',
    'Alt + ArrowUp (열림)',
    'Escape (열림)',
    '글자',
    'Ctrl, Meta 조합, 조합 중(IME)',
  ]);
});

test('미리보기에 라벨 없는 트리거는 aria-label로, 라벨 있는 트리거는 Label로 이름을 얻고 비활성 트리거가 있다', () => {
  open();
  expect(trigger('과일')).toBeEnabled();
  expect(trigger('번호')).toHaveTextContent('1번');
  expect(trigger('border 비활성')).toBeDisabled();
  expect(trigger('underline 비활성')).toBeDisabled();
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

test('select 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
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
