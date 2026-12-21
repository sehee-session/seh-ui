import { act, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { contrast, darkColor, lightColor } from '@seh-ui/tokens';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { pairs, rowsFor } from './contrast-rows';

const open = (name: string) => {
  window.location.hash = `#/${name}`;
  return render(<App />);
};

beforeEach(() => {
  window.location.hash = '';
});

test('tokens 페이지가 라우팅으로 열리고 색 표가 있다', () => {
  open('tokens');
  expect(
    screen.getByRole('heading', { level: 1, name: 'tokens' }),
  ).toBeInTheDocument();
  for (const name of ['scale 팔레트', 'semantic 토큰', '라이트 색 대비']) {
    expect(screen.getByRole('table', { name })).toBeInTheDocument();
  }
});

test('semantic 표의 값은 토큰에서 읽는다', () => {
  open('tokens');
  const table = screen.getByRole('table', { name: 'semantic 토큰' });
  const row = within(table).getByRole('row', { name: /^accent/ });
  expect(row).toHaveTextContent(`orange[700] ${lightColor.accent}`);
  expect(row).toHaveTextContent(`orange[500] ${darkColor.accent}`);
});

test('색 대비 표는 tokens의 contrast 함수와 같은 값을 쓴다', () => {
  for (const color of [lightColor, darkColor]) {
    rowsFor(color).forEach((row) => {
      expect(row.ratio).toBe(contrast(color[row.fg], color[row.bg]));
    });
  }
  open('tokens');
  const table = screen.getByRole('table', { name: '라이트 색 대비' });
  const ratio = contrast(lightColor.onAccent, lightColor.accent).toFixed(2);
  expect(within(table).getAllByText(`${ratio}:1`).length).toBeGreaterThan(0);
});

test('테스트가 검사하는 쌍은 자동 검사, 나머지는 미확인으로 표시한다', () => {
  expect(pairs.filter(({ tested }) => tested)).toHaveLength(19);
  rowsFor(lightColor)
    .filter(({ tested }) => tested)
    .forEach((row) => expect(row.pass).toBe(true));
  open('tokens');
  const table = screen.getByRole('table', { name: '라이트 색 대비' });
  expect(within(table).getAllByText('자동 검사')).toHaveLength(19);
  expect(within(table).getAllByText('미확인')).toHaveLength(3);
});

test('spacing과 size의 용도 구분을 적는다', () => {
  open('tokens');
  expect(screen.getByRole('table', { name: 'spacing' })).toBeInTheDocument();
  expect(screen.getAllByText(/padding·margin·gap/).length).toBeGreaterThan(0);
  expect(screen.getByRole('table', { name: 'shadow' })).toBeInTheDocument();
});

test('typography 페이지가 열리고 설계 결정과 접근성이 채워져 있다', () => {
  open('typography');
  expect(
    screen.getByRole('heading', { level: 1, name: 'typography' }),
  ).toBeInTheDocument();
  expect(
    screen.getAllByText(/as로 태그만 바꿀 수 있어서/).length,
  ).toBeGreaterThan(0);
  expect(screen.queryByText('아직 작성하지 않았습니다.')).toBeNull();
});

test.each(['tokens', 'typography'])(
  '%s 페이지는 라이트·다크 모두 axe 위반이 없다',
  async (name) => {
    open(name);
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
  30_000,
);
