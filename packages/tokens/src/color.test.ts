import { describe, expect, it } from 'vitest';

import {
  darkColor,
  gray,
  green,
  lightColor,
  orange,
  rose,
  yellow,
} from './color';

const scales = { gray, orange, rose, green, yellow };
const scaleValues: string[] = Object.values(scales).flatMap((scale) =>
  Object.values(scale),
);

const hue = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(
    (start) => parseInt(hex.slice(start, start + 2), 16) / 255,
  );
  const max = Math.max(r, g, b);
  const delta = max - Math.min(r, g, b);
  const sector =
    max === r
      ? ((g - b) / delta) % 6
      : max === g
        ? (b - r) / delta + 2
        : (r - g) / delta + 4;

  return (sector * 60 + 360) % 360;
};

const hueGap = (a: string, b: string) => {
  const gap = Math.abs(hue(a) - hue(b));
  return Math.min(gap, 360 - gap);
};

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

  it.each(['accent', 'danger', 'success', 'warning'] as const)(
    '%s 배경 위의 onAccent 글자는 4.5:1 이상이다',
    (name) => {
      expect(contrast(color.onAccent, color[name])).toBeGreaterThanOrEqual(
        TEXT_MIN,
      );
    },
  );

  it('text 배경 위의 bg 글자는 4.5:1 이상이다', () => {
    expect(contrast(color.bg, color.text)).toBeGreaterThanOrEqual(TEXT_MIN);
  });

  it('warning 아이콘은 bg·surface 위에서 3:1 이상이다', () => {
    expect(contrast(color.warning, color.bg)).toBeGreaterThanOrEqual(ICON_MIN);
    expect(contrast(color.warning, color.surface)).toBeGreaterThanOrEqual(
      ICON_MIN,
    );
  });
});

describe.each(Object.entries(scales))('%s scale', (_, scale) => {
  it('밝은 단계에서 어두운 단계로 갈수록 어두워진다', () => {
    const lightness = Object.values(scale).map(luminance);

    lightness.slice(1).forEach((value, index) => {
      expect(value).toBeLessThan(lightness[index]);
    });
  });
});

describe('semantic 색', () => {
  it('라이트와 다크는 같은 토큰 이름을 가진다', () => {
    expect(Object.keys(darkColor).sort()).toEqual(
      Object.keys(lightColor).sort(),
    );
  });

  it.each([
    ['라이트', lightColor],
    ['다크', darkColor],
  ])('%s 값은 모두 scale 안의 값이다', (_, color) => {
    Object.entries(color).forEach(([name, value]) => {
      expect(scaleValues, name).toContain(value);
    });
  });

  it('원래 쓰던 회색 값이 그대로 유지된다', () => {
    expect(lightColor).toMatchObject({
      bg: '#fafbfc',
      surface: '#f2f4f5',
      border: '#e1e4e8',
      text: '#1c2024',
      textDim: '#636a75',
    });
    expect(darkColor).toMatchObject({
      bg: '#0d1117',
      surface: '#161b22',
      border: '#21262d',
      text: '#c9d1d9',
      textDim: '#848d97',
    });
  });

  it('accent는 주황, danger는 rose, warning은 노랑을 가리킨다', () => {
    expect(lightColor).toMatchObject({
      accent: orange[700],
      danger: rose[700],
      warning: yellow[700],
      success: green[700],
    });
    expect(darkColor).toMatchObject({
      accent: orange[500],
      danger: rose[400],
      warning: yellow[500],
      success: green[600],
    });
  });

  it.each([
    ['라이트', lightColor],
    ['다크', darkColor],
  ])('%s에서 accent와 danger는 색상각이 30도 이상 떨어져 있다', (_, color) => {
    expect(hueGap(color.accent, color.danger)).toBeGreaterThanOrEqual(30);
  });
});

describe.each([
  ['라이트', lightColor],
  ['다크', darkColor],
])('%s 테마 테두리', (_, color) => {
  it('borderStrong은 bg·surface 위에서 3:1 이상이다', () => {
    expect(contrast(color.borderStrong, color.bg)).toBeGreaterThanOrEqual(
      ICON_MIN,
    );
    expect(contrast(color.borderStrong, color.surface)).toBeGreaterThanOrEqual(
      ICON_MIN,
    );
  });

  it('borderStrong은 border보다 배경과의 대비가 크다', () => {
    expect(contrast(color.borderStrong, color.bg)).toBeGreaterThan(
      contrast(color.border, color.bg),
    );
  });
});
