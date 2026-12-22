import { contrast, darkColor, lightColor } from '@seh-ui/tokens';

export type ColorName = keyof typeof lightColor;

export type ContrastPair = {
  fg: ColorName;
  bg: ColorName;
  min: number;
  kind: '글자' | '아이콘·테두리';
  tested: boolean;
};

const TEXT_MIN = 4.5;
const ICON_MIN = 3;

const on = (
  fgs: ColorName[],
  bgs: ColorName[],
  min: number,
  kind: ContrastPair['kind'],
  tested: boolean,
): ContrastPair[] =>
  fgs.flatMap((fg) => bgs.map((bg) => ({ fg, bg, min, kind, tested })));

export const pairs: ContrastPair[] = [
  ...on(
    ['text', 'textDim', 'accent', 'danger', 'success'],
    ['bg', 'surface'],
    TEXT_MIN,
    '글자',
    true,
  ),
  ...on(
    ['onAccent'],
    ['accent', 'danger', 'success', 'warning'],
    TEXT_MIN,
    '글자',
    true,
  ),
  ...on(['bg'], ['text'], TEXT_MIN, '글자', true),
  ...on(['warning'], ['bg', 'surface'], ICON_MIN, '아이콘·테두리', true),
  ...on(['borderStrong'], ['bg', 'surface'], ICON_MIN, '아이콘·테두리', true),
  ...on(['warning'], ['bg', 'surface'], TEXT_MIN, '글자', false),
  ...on(['border'], ['bg'], ICON_MIN, '아이콘·테두리', false),
];

export const themes = [
  { name: '라이트', color: lightColor },
  { name: '다크', color: darkColor },
] as const;

export const rowsFor = (color: typeof lightColor) =>
  pairs.map((pair) => {
    const ratio = contrast(color[pair.fg], color[pair.bg]);
    return { ...pair, ratio, pass: ratio >= pair.min };
  });
