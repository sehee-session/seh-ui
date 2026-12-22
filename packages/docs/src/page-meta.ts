export type CheckLevel = 'auto' | 'manual' | 'none';

export type A11yItem = {
  text: string;
  level: CheckLevel;
};

export type PropRow = {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
};

export type PropTable = {
  title: string;
  rows: PropRow[];
};

export type KeyRow = {
  keys: string;
  action: string;
  level: CheckLevel;
};

export const defineProps =
  <P>() =>
  (
    rows: (Omit<PropRow, 'name'> & { name: Extract<keyof P, string> })[],
  ): PropRow[] =>
    rows;

export const unionType = (values: readonly string[]) =>
  values.map((value) => `'${value}'`).join(' | ');

export type PageMeta = {
  usage?: string[];
  props?: PropRow[];
  propTables?: PropTable[];
  keyTable?: KeyRow[];
  decisions?: string[];
  a11y?: {
    keyboard?: A11yItem[];
    screenReader?: A11yItem[];
    contrast?: A11yItem[];
  };
};

export const checkLevelLabel: Record<CheckLevel, string> = {
  auto: '자동 검사',
  manual: '직접 확인',
  none: '미확인',
};

export const a11yGroups = [
  { key: 'keyboard', title: '키보드' },
  { key: 'screenReader', title: '스크린 리더' },
  { key: 'contrast', title: '색 대비' },
] as const;
