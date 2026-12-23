import { TableOfContents } from '@seh-ui/react';
import type * as React from 'react';

import type { PageSection } from './page-sections';

const HEADER_OFFSET = 72;

const scrollToSection = (event: React.MouseEvent<HTMLElement>) => {
  const link = (event.target as HTMLElement).closest('a');
  const target = link && document.getElementById(link.hash.slice(1));
  if (!link || !target) return;
  event.preventDefault();
  target.scrollIntoView({ block: 'start' });
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
};

export const PageToc = ({ sections }: { sections: PageSection[] }) => (
  <aside className="docs-toc">
    <TableOfContents
      items={sections}
      title="이 페이지 목차"
      offset={HEADER_OFFSET}
      onClick={scrollToSection}
    />
  </aside>
);
