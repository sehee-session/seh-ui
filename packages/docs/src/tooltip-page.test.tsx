import { act, fireEvent, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { App } from './app';
import { meta } from './examples/tooltip';

const open = () => {
  window.location.hash = '#/tooltip';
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

const tip = (text: string) =>
  within(preview()).getByText(text, { selector: '[role="tooltip"]' });

beforeEach(() => {
  window.location.hash = '';
});

afterEach(() => {
  vi.useRealTimers();
});

test('tooltip 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'tooltip' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았습니다.')).toBeNull();
  expect(screen.getAllByText(/트리거 하나를 감쌉니다/)).not.toHaveLength(0);
});

test('props 표와 키보드 동작 표가 있고 placement는 값을 적는다', () => {
  open();
  const table = screen.getByRole('table', { name: 'props' });
  expect(rowNames(table)).toEqual([
    'content',
    'children',
    'placement',
    'delay',
    'className',
  ]);
  expect(
    within(table).getByRole('row', { name: /^placement/ }),
  ).toHaveTextContent("'top' | 'bottom' | 'left' | 'right'");
  expect(rowNames(screen.getByRole('table', { name: '키보드 동작' }))).toEqual([
    'Tab (트리거에 포커스가 들어옴)',
    'Tab (트리거에서 포커스가 나감)',
    'Escape (트리거 안에 포커스가 있을 때)',
  ]);
});

test('미리보기의 툴팁은 처음에 닫혀 있고 트리거의 설명으로 이어진다', () => {
  open();
  ['top', 'bottom', 'left', 'right'].forEach((text) => {
    expect(tip(text)).not.toBeVisible();
    expect(
      within(preview()).getByRole('button', { name: text }),
    ).toHaveAccessibleDescription(text);
  });
  expect(
    within(preview()).getByRole('button', { name: '설정' }),
  ).toHaveAccessibleDescription('설정');
});

test('키보드 동작 표대로 포커스로 열리고 Escape로 닫히며 포커스는 남는다', () => {
  open();
  const button = within(preview()).getByRole('button', { name: 'top' });
  act(() => button.focus());
  expect(tip('top')).toBeVisible();
  fireEvent.keyDown(button, { key: 'Escape' });
  expect(tip('top')).not.toBeVisible();
  expect(document.activeElement).toBe(button);
  act(() => button.blur());
  act(() => button.focus());
  expect(tip('top')).toBeVisible();
  act(() => button.blur());
  expect(tip('top')).not.toBeVisible();
});

test('마우스로만 연 툴팁은 포커스가 없어 Escape가 닫지 못한다', () => {
  open();
  const button = within(preview()).getByRole('button', { name: 'left' });
  fireEvent.mouseEnter(button.parentElement as HTMLElement);
  expect(tip('left')).toBeVisible();
  fireEvent.keyDown(document.body, { key: 'Escape' });
  expect(tip('left')).toBeVisible();
  fireEvent.mouseLeave(button.parentElement as HTMLElement);
  expect(tip('left')).not.toBeVisible();
});

test('마지막 예제는 delay 300ms가 지나야 열린다', () => {
  vi.useFakeTimers();
  open();
  const button = within(preview()).getByRole('button', { name: '설정' });
  act(() => button.focus());
  act(() => {
    vi.advanceTimersByTime(299);
  });
  expect(tip('설정')).not.toBeVisible();
  act(() => {
    vi.advanceTimersByTime(1);
  });
  expect(tip('설정')).toBeVisible();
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
  'tooltip 페이지는 라이트·다크 모두 axe 위반이 없다',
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
