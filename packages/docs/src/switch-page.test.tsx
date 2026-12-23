import { act, fireEvent, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { meta } from './examples/switch';
import { keyboardTable, openTab } from './page-test-utils';

const open = () => {
  window.location.hash = '#/switch';
  return render(<App />);
};

const preview = () => screen.getByRole('region', { name: '미리보기' });

beforeEach(() => {
  window.location.hash = '';
});

test('switch 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'switch' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
  expect(screen.getAllByText(/role="switch"를 단 checkbox/)).not.toHaveLength(
    0,
  );
});

test('props 표의 이름이 컴포넌트 props와 같고 키보드 표에 Space와 Enter가 있다', () => {
  open();
  const names = (table: HTMLElement) =>
    within(table)
      .getAllByRole('rowheader')
      .map((cell) => cell.textContent);
  expect(names(screen.getByRole('table', { name: 'props' }))).toEqual([
    'label',
    'checked',
    'defaultChecked',
    'onChange',
    'disabled',
    'aria-label',
    'className',
  ]);
  expect(names(keyboardTable())).toEqual(['Tab', 'Space', 'Enter']);
});

test('첫 스위치는 켜짐·꺼짐 글자가 상태를 따라 바뀐다', () => {
  open();
  const first = within(preview()).getByRole('switch', { name: '알림 꺼짐' });
  expect(first).not.toBeChecked();
  fireEvent.click(first);
  const on = within(preview()).getByRole('switch', { name: '알림 켜짐' });
  expect(on).toBeChecked();
});

test('미리보기의 비활성·라벨 없는 스위치가 속성으로 알려진다', () => {
  open();
  const disabledOff = within(preview()).getByRole('switch', {
    name: '비활성 (꺼짐)',
  });
  expect(disabledOff).toBeDisabled();
  expect(disabledOff).not.toBeChecked();
  expect(
    within(preview()).getByRole('switch', { name: '비활성 (켜짐)' }),
  ).toBeChecked();
  expect(
    within(preview()).getByRole('switch', { name: '라벨 없는 스위치' }),
  ).toBeEnabled();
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

test('switch 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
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
