import { expect, test } from 'vitest';

import { parseHash, toHref } from './route';

const names = ['button', 'tabs'];

test('해시에서 페이지 이름을 읽는다', () => {
  expect(parseHash('#/button', names)).toBe('button');
  expect(parseHash('#button', names)).toBe('button');
});

test('없는 경로와 빈 해시는 홈이다', () => {
  expect(parseHash('#/nope', names)).toBe('');
  expect(parseHash('', names)).toBe('');
  expect(parseHash('#/', names)).toBe('');
});

test('페이지 이름으로 링크를 만든다', () => {
  expect(toHref('button')).toBe('#/button');
});
