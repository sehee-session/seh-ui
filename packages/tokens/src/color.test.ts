import { describe, expect, it } from 'vitest';

import { darkColor, lightColor } from './color';

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

const TEXT_MIN = 4.5;
const ICON_MIN = 3;

describe.each([
  ['라이트', lightColor],
  ['다크', darkColor],
])('%s 테마 글자 대비', (_, color) => {
  it.each(['text', 'textDim', 'accent', 'danger', 'success'] as const)(
    '%s 글자는 bg·surface 위에서 4.5:1 이상이다',
    (name) => {
      expect(contrast(color[name], color.bg)).toBeGreaterThanOrEqual(TEXT_MIN);
      expect(contrast(color[name], color.surface)).toBeGreaterThanOrEqual(
        TEXT_MIN,
      );
    },
  );

  it.each(['accent', 'danger', 'success'] as const)(
    '%s 배경 위의 onAccent 글자는 4.5:1 이상이다',
    (name) => {
      expect(contrast(color.onAccent, color[name])).toBeGreaterThanOrEqual(
        TEXT_MIN,
      );
    },
  );

  it('warning 아이콘은 bg·surface 위에서 3:1 이상이다', () => {
    expect(contrast(color.warning, color.bg)).toBeGreaterThanOrEqual(ICON_MIN);
    expect(contrast(color.warning, color.surface)).toBeGreaterThanOrEqual(
      ICON_MIN,
    );
  });
});
