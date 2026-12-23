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
import { meta } from './examples/dialog';
import { keyboardTable, openTab } from './page-test-utils';

const showModal = vi.fn(function (this: HTMLDialogElement) {
  this.setAttribute('open', '');
});

const close = vi.fn(function (this: HTMLDialogElement) {
  this.removeAttribute('open');
});

const open = () => {
  window.location.hash = '#/dialog';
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

const openDialog = () => {
  fireEvent.click(
    within(preview()).getByRole('button', { name: '대화상자 열기' }),
  );
  return screen.getByRole('dialog', { hidden: true });
};

beforeEach(() => {
  window.location.hash = '';
  Object.assign(HTMLDialogElement.prototype, { showModal, close });
});

afterEach(() => {
  cleanup();
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal');
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'close');
  showModal.mockClear();
  close.mockClear();
});

test('dialog 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'dialog' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
  expect(screen.getAllByText(/Esc, 배경/)).not.toHaveLength(0);
});

test('컴포넌트별 props 표와 키보드 동작 표가 있다', () => {
  open();
  const [root, content, parts, closeTable] = [
    'Dialog.Root',
    'Dialog.Content',
    'Dialog.Title, Dialog.Description, Dialog.Actions',
    'Dialog.Close',
  ].map((name) => screen.getByRole('table', { name: `props: ${name}` }));
  expect(rowNames(root)).toEqual(['open', 'onOpenChange', 'children']);
  expect(rowNames(content)).toEqual([
    'closeOnBackdropClick',
    'className',
    'onCancel',
    'onClick',
    'onClose',
    'ref',
  ]);
  expect(rowNames(parts)).toEqual([
    'Dialog.Title',
    'Dialog.Description',
    'Dialog.Actions',
  ]);
  expect(rowNames(closeTable)).toEqual(['variant', 'onClick']);
  expect(rowNames(keyboardTable())).toEqual([
    'Enter, Space (열기 버튼)',
    'Tab, Shift+Tab',
    'Escape',
    'Enter, Space (닫기 버튼)',
  ]);
});

test('처음에는 닫혀 있고 열기 버튼이 모달로 연다', () => {
  open();
  expect(screen.queryByRole('dialog', { hidden: true })).toBeNull();
  const dialog = openDialog();
  expect(showModal).toHaveBeenCalledTimes(1);
  expect(dialog).toHaveAttribute('open');
});

test('열린 대화상자는 Title과 Description으로 이름과 설명이 이어진다', () => {
  open();
  const dialog = openDialog();
  expect(dialog).toHaveAccessibleName('프로필 수정');
  expect(dialog).toHaveAccessibleDescription('이름과 소개를 바꿀 수 있어요.');
});

test('키보드 동작 표대로 Esc(cancel)로 닫기를 요청하면 닫힌다', () => {
  open();
  const dialog = openDialog();
  const notPrevented = fireEvent(
    dialog,
    new Event('cancel', { cancelable: true }),
  );
  expect(notPrevented).toBe(false);
  expect(screen.queryByRole('dialog', { hidden: true })).toBeNull();
  expect(close).toHaveBeenCalled();
});

test('닫기 버튼으로 닫히고 다시 열 수 있다', () => {
  open();
  openDialog();
  fireEvent.click(screen.getByRole('button', { name: '닫기', hidden: true }));
  expect(screen.queryByRole('dialog', { hidden: true })).toBeNull();
  openDialog();
  expect(showModal).toHaveBeenCalledTimes(2);
});

test('배경(dialog 자체)을 누르면 닫히고 안쪽을 누르면 닫히지 않는다', () => {
  open();
  const dialog = openDialog();
  fireEvent.click(within(dialog).getByText('프로필 수정'));
  expect(screen.getByRole('dialog', { hidden: true })).toBeInTheDocument();
  fireEvent.click(dialog);
  expect(screen.queryByRole('dialog', { hidden: true })).toBeNull();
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

test(
  'dialog 페이지는 라이트·다크 모두 axe 위반이 없다',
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
