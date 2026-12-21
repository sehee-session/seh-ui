import { act, fireEvent, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { toast } from '@seh-ui/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { App } from './app';
import { meta } from './examples/toast';

const open = () => {
  window.location.hash = '#/toast';
  return render(<App />);
};

const rowNames = (table: HTMLElement) =>
  within(table)
    .getAllByRole('rowheader')
    .map((cell) => cell.textContent);

const viewport = () =>
  document.querySelector('[aria-live="polite"]') as HTMLElement;

beforeEach(() => {
  window.location.hash = '';
});

afterEach(() => {
  act(() => toast.dismiss());
  vi.useRealTimers();
});

test('toast 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'toast' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았습니다.')).toBeNull();
  expect(
    screen.getAllByText(/ToastProvider \/>를 한 번 둡니다/),
  ).not.toHaveLength(0);
});

test('props 표가 toast 호출·메서드·ToastProvider 순서로 있다', () => {
  open();
  expect(
    rowNames(
      screen.getByRole('table', { name: 'props: toast(message, options)' }),
    ),
  ).toEqual(['id', 'description', 'duration']);
  expect(
    rowNames(screen.getByRole('table', { name: 'props: toast의 메서드' })),
  ).toEqual(['info', 'success', 'error', 'warning', 'loading', 'dismiss']);
  expect(
    rowNames(screen.getByRole('table', { name: 'props: ToastProvider' })),
  ).toEqual(['icons', 'closeLabel', 'className']);
});

test('미리보기에서 error만 alert이고 나머지는 aria-live="polite" 안에 있으며 포커스를 가져오지 않는다', () => {
  open();
  const preview = screen.getByRole('region', { name: '미리보기' });
  const info = within(preview).getByRole('button', { name: 'info' });
  info.focus();
  fireEvent.click(info);
  expect(within(viewport()).getByText('info 토스트')).toBeInTheDocument();
  expect(screen.queryByRole('alert')).toBeNull();
  expect(document.activeElement).toBe(info);

  fireEvent.click(within(preview).getByRole('button', { name: 'error' }));
  expect(screen.getByRole('alert')).toHaveTextContent('error 토스트');
  expect(viewport()).not.toHaveAttribute('role');
  expect(document.activeElement).toBe(info);
});

test('사용법에 적은 대로 4초 뒤 사라지고 마우스를 올리면 멈춘다', () => {
  vi.useFakeTimers();
  open();
  const preview = screen.getByRole('region', { name: '미리보기' });

  fireEvent.click(within(preview).getByRole('button', { name: 'success' }));
  expect(screen.getByText('success 토스트')).toBeInTheDocument();
  act(() => {
    vi.advanceTimersByTime(3900);
  });
  expect(screen.getByText('success 토스트')).toBeInTheDocument();
  act(() => {
    vi.advanceTimersByTime(500);
  });
  expect(screen.queryByText('success 토스트')).toBeNull();

  fireEvent.click(within(preview).getByRole('button', { name: 'warning' }));
  fireEvent.pointerEnter(viewport());
  act(() => {
    vi.advanceTimersByTime(10000);
  });
  expect(screen.getByText('warning 토스트')).toBeInTheDocument();
  fireEvent.pointerLeave(viewport());
  act(() => {
    vi.advanceTimersByTime(4500);
  });
  expect(screen.queryByText('warning 토스트')).toBeNull();
});

test('loading은 스스로 사라지지 않고 같은 토스트가 success로 바뀐다', () => {
  vi.useFakeTimers();
  open();
  const preview = screen.getByRole('region', { name: '미리보기' });

  fireEvent.click(
    within(preview).getByRole('button', { name: 'loading → success' }),
  );
  expect(screen.getByText('저장하는 중')).toBeInTheDocument();
  act(() => {
    vi.advanceTimersByTime(1400);
  });
  expect(screen.getByText('저장하는 중')).toBeInTheDocument();
  act(() => {
    vi.advanceTimersByTime(200);
  });
  expect(screen.queryByText('저장하는 중')).toBeNull();
  expect(screen.getAllByText('저장했어요')).toHaveLength(1);
});

test('모두 닫기가 토스트를 모두 지우고 닫기 버튼의 이름은 closeLabel이다', () => {
  open();
  const preview = screen.getByRole('region', { name: '미리보기' });

  fireEvent.click(within(preview).getByRole('button', { name: 'info' }));
  fireEvent.click(within(preview).getByRole('button', { name: 'warning' }));
  expect(
    within(viewport()).getAllByRole('button', { name: '토스트 닫기' }),
  ).toHaveLength(2);
  fireEvent.click(within(preview).getByRole('button', { name: '모두 닫기' }));
  expect(within(viewport()).queryByRole('button')).toBeNull();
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
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test(
  'toast 페이지는 라이트·다크 모두 axe 위반이 없다',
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
