import { a11yGroups, type PageMeta } from './page-meta';

export type PageSection = {
  id: string;
  label: string;
  depth: 1 | 2;
};

export type PageTab = 'preview' | 'tokens' | 'a11y';

export const getTabs = (hasTokens: boolean) => [
  { value: 'preview', label: '미리보기' },
  ...(hasTokens ? [{ value: 'tokens', label: '토큰' }] : []),
  { value: 'a11y', label: '접근성' },
];

export const hasProps = (meta?: PageMeta): meta is PageMeta =>
  Boolean(meta?.props?.length || meta?.propTables?.length);

export const getSections = (tab: PageTab): PageSection[] => {
  if (tab === 'tokens') return [];
  if (tab === 'a11y') {
    return a11yGroups.map(({ key, title }) => ({
      id: `docs-a11y-${key}`,
      label: title,
      depth: 1 as const,
    }));
  }
  return [
    { id: 'docs-source', label: '소스 코드', depth: 1 },
    { id: 'docs-decisions', label: '설계 결정', depth: 1 },
  ];
};
