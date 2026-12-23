import { render, screen, within } from '@testing-library/react';
import { expect, test } from 'vitest';

import ButtonExample from './examples/button';
import { Page } from './page';
import { getTokenUsage } from './token-usage';

const tokensOf = (name: string, group: string) =>
  getTokenUsage(name)
    .find((item) => item.name === name)
    ?.groups.find(({ key }) => key === group)?.names;

test('컴포넌트 스타일에서 사용한 토큰을 뽑는다', () => {
  expect(tokensOf('button', 'radius')).toEqual(['md']);
  expect(tokensOf('button', 'size')).toContain('2xl');
});

test('함수 인자로 넘긴 토큰도 뽑는다', () => {
  expect(tokensOf('typography', 'fontSize')).toEqual([
    'md',
    'lg',
    'xl',
    '2xl',
    '3xl',
    '4xl',
  ]);
});

test('그룹 전체를 쓰면 모든 단계를 보여준다', () => {
  expect(tokensOf('stack', 'spacing')).toEqual([
    'xs',
    'sm',
    'md',
    'lg',
    'xl',
    '2xl',
  ]);
});

test('공유 스타일은 자기 토큰에 포함한다', () => {
  expect(tokensOf('input', 'color')).toContain('borderStrong');
});

test('함께 쓰는 컴포넌트의 토큰을 따로 보여준다', () => {
  const names = getTokenUsage('color-mode-toggle').map(({ name }) => name);

  expect(names).toContain('select');
  expect(names[0]).toBe('color-mode-toggle');
});

test('토큰이 없는 페이지는 빈 목록이다', () => {
  expect(getTokenUsage('tokens')).toEqual([]);
});

test('컴포넌트 페이지에 사용한 토큰 섹션을 그린다', () => {
  render(<Page name="button" Example={ButtonExample} source="" />);

  const section = screen.getByRole('region', { name: '사용한 토큰' });

  expect(within(section).getByText('radius.md')).toBeDefined();
  expect(
    screen.getAllByRole('link', { name: '사용한 토큰' }).length,
  ).toBeGreaterThan(0);
});
