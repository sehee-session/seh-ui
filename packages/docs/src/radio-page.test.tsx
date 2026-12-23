import { act, fireEvent, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { meta } from './examples/radio';
import { keyboardTable, openTab } from './page-test-utils';

const open = () => {
  window.location.hash = '#/radio';
  return render(<App />);
};

const preview = () => screen.getByRole('region', { name: '미리보기' });

const group = (name: string) => within(preview()).getByRole('group', { name });

beforeEach(() => {
  window.location.hash = '';
});

test('radio 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'radio' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
  expect(screen.getAllByText(/appearance: none/)).not.toHaveLength(0);
});

test('props 표의 이름이 컴포넌트 props와 같고 키보드 표가 방향키 두 묶음을 적는다', () => {
  open();
  const names = (table: HTMLElement) =>
    within(table)
      .getAllByRole('rowheader')
      .map((cell) => cell.textContent);
  expect(names(screen.getByRole('table', { name: 'props' }))).toEqual([
    'label',
    'name',
    'value',
    'checked',
    'defaultChecked',
    'onChange',
    'disabled',
    'aria-invalid',
    'className',
  ]);
  expect(names(keyboardTable())).toEqual([
    'Tab',
    'ArrowDown, ArrowRight',
    'ArrowUp, ArrowLeft',
    'Space',
  ]);
});

test('배송 방법 그룹은 한 번에 하나만 선택되고 비활성 항목이 있다', () => {
  open();
  const delivery = group('배송 방법');
  const radio = (name: string) =>
    within(delivery).getByRole('radio', { name }) as HTMLInputElement;
  expect(radio('택배')).toBeChecked();
  expect(radio('해외 배송')).toBeDisabled();
  fireEvent.click(radio('퀵서비스'));
  expect(radio('퀵서비스')).toBeChecked();
  expect(radio('택배')).not.toBeChecked();
  expect(
    [...delivery.querySelectorAll('input')].every(
      (input) => input.name === 'delivery',
    ),
  ).toBe(true);
});

test('오류와 비활성 라디오가 속성으로 알려진다', () => {
  open();
  const state = group('오류와 비활성');
  expect(
    within(state).getByRole('radio', { name: '선택이 필요해요' }),
  ).toBeInvalid();
  const disabled = within(state).getByRole('radio', { name: '선택된 비활성' });
  expect(disabled).toBeDisabled();
  expect(disabled).toBeChecked();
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

test('radio 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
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
