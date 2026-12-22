import { contrast, darkColor, lightColor } from '@seh-ui/tokens';
import { expect, test } from 'vitest';

import { highlight } from './highlight';

const sample = `import { Button } from '@seh-ui/react';

// 주석
export const Example = () => (
  <Button variant="primary" onClick={() => count + 42}>
    {\`값 \${true}\`}
  </Button>
);
`;

test('TSX 소스를 줄과 토큰으로 나누고 이어 붙이면 원본과 같다', async () => {
  const lines = await highlight(sample);
  expect(
    lines.map((line) => line.map((t) => t.content).join('')).join('\n'),
  ).toBe(sample.replace(/\n$/, '\n'));
  expect(lines.flat().some((token) => token.light !== token.dark)).toBe(true);
});

test('라이트와 다크 토큰 색은 각 테마의 bg와 surface 위에서 대비 4.5 이상이다', async () => {
  const tokens = (await highlight(sample)).flat();
  const themes = [
    { key: 'light', color: lightColor },
    { key: 'dark', color: darkColor },
  ] as const;

  for (const { key, color } of themes) {
    for (const token of tokens) {
      const fg = token[key];
      if (!fg) continue;
      for (const bg of [color.bg, color.surface]) {
        expect(
          contrast(fg.slice(0, 7), bg),
          `${key} ${fg} ${token.content}`,
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
  }
});
