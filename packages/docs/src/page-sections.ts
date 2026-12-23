import { a11yGroups, type PageMeta } from './page-meta';

export type PageSection = {
  id: string;
  label: string;
  depth: 1 | 2;
};

export const hasUsage = (meta?: PageMeta): meta is PageMeta =>
  Boolean(
    meta?.props?.length ||
    meta?.usage?.length ||
    meta?.propTables?.length ||
    meta?.keyTable?.length,
  );

export const getSections = (
  meta?: PageMeta,
  hasTokens = false,
): PageSection[] => [
  { id: 'docs-preview', label: '미리보기', depth: 1 },
  { id: 'docs-source', label: '소스 코드', depth: 1 },
  ...(hasUsage(meta)
    ? [{ id: 'docs-props', label: '사용법', depth: 1 } as const]
    : []),
  ...(hasTokens
    ? [{ id: 'docs-tokens', label: '사용한 토큰', depth: 1 } as const]
    : []),
  { id: 'docs-decisions', label: '설계 결정', depth: 1 },
  { id: 'docs-a11y', label: '접근성', depth: 1 },
  ...a11yGroups.map(({ key, title }) => ({
    id: `docs-a11y-${key}`,
    label: title,
    depth: 2 as const,
  })),
];
