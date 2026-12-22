import { contrast, darkColor, lightColor } from '@seh-ui/tokens';
import { expect, test } from 'vitest';

import { tokenize } from './highlight';

test('키워드, 문자열, 숫자, 주석을 구분한다', () => {
  const tokens = tokenize(
    "import { a } from 'x'; // note\nconst n = 42;\n/* block */",
  );
  const kinds = (kind: string) =>
    tokens.filter((token) => token.kind === kind).map((token) => token.text);

  expect(kinds('keyword')).toEqual(['import', 'from', 'const']);
  expect(kinds('string')).toEqual(["'x'"]);
  expect(kinds('number')).toEqual(['42']);
  expect(kinds('comment')).toEqual(['// note', '/* block */']);
});

test('토큰을 이어 붙이면 원본과 같다', () => {
  const source =
    "<Button variant=\"primary\">{`a ${1}`}</Button>\n  // x\n'it\\'s'";
  expect(
    tokenize(source)
      .map((token) => token.text)
      .join(''),
  ).toBe(source);
});

test('문자열 안의 키워드는 문자열로 남는다', () => {
  expect(tokenize("'import const'")).toEqual([
    { kind: 'string', text: "'import const'" },
  ]);
});

test('하이라이트 색은 라이트와 다크 배경에서 글자 대비 4.5 이상이다', () => {
  for (const color of [lightColor, darkColor]) {
    for (const fg of ['accent', 'success', 'danger', 'textDim'] as const) {
      for (const bg of ['bg', 'surface'] as const) {
        expect(contrast(color[fg], color[bg])).toBeGreaterThanOrEqual(4.5);
      }
    }
  }
});
