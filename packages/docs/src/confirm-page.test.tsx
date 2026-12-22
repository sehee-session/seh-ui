import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import axe from 'axe-core';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { App } from './app';
import { meta } from './examples/confirm';

const showModal = vi.fn(function (this: HTMLDialogElement) {
  if (this.open) return;
  this.setAttribute('open', '');
});

const close = vi.fn(function (this: HTMLDialogElement) {
  this.removeAttribute('open');
});

const open = () => {
  window.location.hash = '#/confirm';
  return render(<App />);
};

const rowNames = (table: HTMLElement) =>
  within(table)
    .getAllByRole('rowheader')
    .map((cell) => cell.textContent);

const preview = () =>
  screen
    .getByRole('region', { name: '미리보기' })
    .querySelector<HTMLElement>('.docs-preview') as HTMLElement;

const press = (name: string) =>
  fireEvent.click(within(preview()).getByRole('button', { name }));

const alertDialog = () => screen.getByRole('alertdialog', { hidden: true });

const dialogButton = (name: string) =>
  within(alertDialog()).getByRole('button', { name, hidden: true });

beforeEach(() => {
  window.location.hash = '';
  Object.assign(HTMLDialogElement.prototype, { showModal, close });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal');
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'close');
  showModal.mockClear();
  close.mockClear();
});

test('confirm 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'confirm' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았습니다.')).toBeNull();
  expect(screen.getAllByText(/세 가지 방법으로 엽니다/)).not.toHaveLength(0);
});

test('Confirm과 confirm.open의 props 표, 키보드 동작 표가 있다', () => {
  open();
  const confirmTable = screen.getByRole('table', { name: 'props: Confirm' });
  expect(rowNames(confirmTable)).toEqual([
    'trigger',
    'open',
    'onOpenChange',
    'title',
    'description',
    'confirmText',
    'cancelText',
    'confirmVariant',
    'onConfirm',
  ]);
  expect(
    within(confirmTable).getByRole('row', { name: /^confirmVariant/ }),
  ).toHaveTextContent("'primary' | 'secondary' | 'danger'");
  expect(
    rowNames(
      screen.getByRole('table', { name: 'props: confirm.open(options)' }),
    ),
  ).toEqual([
    'title',
    'description',
    'confirmText',
    'cancelText',
    'confirmVariant',
    'onConfirm',
  ]);
  expect(rowNames(screen.getByRole('table', { name: '키보드 동작' }))).toEqual([
    'Enter, Space (트리거 또는 열기 버튼)',
    'Tab, Shift+Tab',
    'Escape',
    'Enter, Space (확인 버튼)',
  ]);
});

test('열면 alertdialog이고 이름·설명이 이어지며 포커스가 취소 버튼으로 간다', () => {
  open();
  press('삭제');
  const dialog = alertDialog();
  expect(showModal).toHaveBeenCalled();
  expect(dialog).toHaveAccessibleName('삭제할까요?');
  expect(dialog).toHaveAccessibleDescription('되돌릴 수 없어요.');
  expect(document.activeElement).toBe(dialogButton('취소'));
});

test('세 가지 열기 방식 모두 취소 버튼에 포커스가 간다', () => {
  open();
  ['confirm.open으로 열기', 'open으로 열기'].forEach((name) => {
    press(name);
    expect(document.activeElement).toBe(dialogButton('취소'));
    fireEvent.keyDown(alertDialog(), { key: 'Escape' });
    expect(screen.queryByRole('alertdialog', { hidden: true })).toBeNull();
  });
});

test('Escape는 취소와 같아 닫고 confirm.open의 결과는 false다', async () => {
  open();
  press('confirm.open으로 열기');
  await act(async () => {
    fireEvent.keyDown(alertDialog(), { key: 'Escape' });
  });
  expect(screen.queryByRole('alertdialog', { hidden: true })).toBeNull();
  expect(screen.getByText('발행을 취소했습니다.')).toBeInTheDocument();
});

test('cancel 이벤트도 막고 취소로 처리한다', () => {
  open();
  press('open으로 열기');
  const notPrevented = fireEvent(
    alertDialog(),
    new Event('cancel', { cancelable: true }),
  );
  expect(notPrevented).toBe(false);
  expect(screen.queryByRole('alertdialog', { hidden: true })).toBeNull();
});

test('배경(dialog 자체)을 눌러도 닫히지 않는다', () => {
  open();
  press('open으로 열기');
  fireEvent.click(alertDialog());
  expect(alertDialog()).toBeInTheDocument();
});

test('확인하면 처리 중에는 버튼이 비활성이고 Escape가 닫지 못하며 끝나면 닫힌다', async () => {
  vi.useFakeTimers();
  open();
  press('삭제');
  fireEvent.click(dialogButton('삭제하기'));
  expect(dialogButton('처리 중...')).toBeDisabled();
  expect(dialogButton('취소')).toBeDisabled();
  expect(document.activeElement).toBe(alertDialog());
  fireEvent.keyDown(alertDialog(), { key: 'Escape' });
  expect(alertDialog()).toBeInTheDocument();
  await act(async () => {
    await vi.advanceTimersByTimeAsync(1000);
  });
  expect(screen.queryByRole('alertdialog', { hidden: true })).toBeNull();
  expect(screen.getByText('삭제했습니다.')).toBeInTheDocument();
});

test('confirm.open은 확인하면 true로 끝난다', async () => {
  vi.useFakeTimers();
  open();
  press('confirm.open으로 열기');
  fireEvent.click(dialogButton('발행하기'));
  await act(async () => {
    await vi.advanceTimersByTimeAsync(1000);
  });
  expect(screen.getByText('발행했습니다.')).toBeInTheDocument();
});

test('접근성 항목마다 확인 수준이 있고 세 영역이 모두 채워져 있다', () => {
  expect(meta.a11y?.keyboard?.length).toBeGreaterThan(0);
  expect(meta.a11y?.screenReader?.length).toBeGreaterThan(0);
  expect(meta.a11y?.contrast?.length).toBeGreaterThan(0);
  [...Object.values(meta.a11y ?? {}).flat(), ...(meta.keyTable ?? [])].forEach(
    ({ level }) => expect(['auto', 'manual', 'none']).toContain(level),
  );
  open();
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test(
  'confirm 페이지는 라이트·다크 모두 axe 위반이 없다',
  { timeout: 30000 },
  async () => {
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
  },
);
