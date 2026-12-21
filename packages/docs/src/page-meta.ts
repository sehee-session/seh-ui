export type CheckLevel = 'auto' | 'manual' | 'none';

export type A11yItem = {
  text: string;
  level: CheckLevel;
};

export type PageMeta = {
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
