import { act, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { meta } from './examples/textarea';

const open = () => {
  window.location.hash = '#/textarea';
  return render(<App />);
};

beforeEach(() => {
  window.location.hash = '';
});

test('textarea 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'textarea' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았습니다.')).toBeNull();
  expect(screen.getAllByText(/같은 fieldVariants/)).not.toHaveLength(0);
});

test('props 표의 이름과 variant·size 값을 적는다', () => {
  open();
  const table = screen.getByRole('table', { name: 'props' });
  expect(
    within(table)
      .getAllByRole('rowheader')
      .map((cell) => cell.textContent),
  ).toEqual([
    'variant',
    'size',
    'className',
    'disabled',
    'rows',
    'aria-invalid',
  ]);
  expect(
    within(table).getByRole('row', { name: /^variant/ }),
  ).toHaveTextContent("'border' | 'underline'");
  expect(within(table).getByRole('row', { name: /^size/ })).toHaveTextContent(
    "'sm' | 'md' | 'lg'",
  );
});

test('미리보기는 변형·크기마다 입력창을 그리고 오류·비활성 상태를 속성으로 알린다', () => {
  open();
  const preview = screen.getByRole('region', { name: '미리보기' });
  expect(within(preview).getAllByRole('textbox')).toHaveLength(10);
  expect(
    within(preview).getByRole('textbox', { name: 'underline 오류' }),
  ).toBeInvalid();
  expect(
    within(preview).getByRole('textbox', { name: 'border 비활성' }),
  ).toBeDisabled();
  expect(
    within(preview).getByRole('textbox', { name: 'border md' }),
  ).toBeValid();
});

test('사용법에 변형과 크기 설명이 모두 있다', () => {
  open();
  expect(screen.getByText(/^variant="underline":/)).toHaveTextContent(
    'resize: none',
  );
  expect(screen.getByText(/^size="lg":/)).toBeInTheDocument();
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

test('textarea 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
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
