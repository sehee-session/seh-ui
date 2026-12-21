import { TableOfContents, vars } from '@seh-ui/react';
import { type CSSProperties, useRef } from 'react';

const layout: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 12rem',
  gap: vars.spacing.xl,
  height: '16rem',
};

const scroller: CSSProperties = { overflowY: 'auto' };

const sections = [
  { id: 'toc-install', label: 'Installation', depth: 1 },
  { id: 'toc-props', label: 'Props', depth: 1 },
  { id: 'toc-examples', label: 'Examples', depth: 1 },
  { id: 'toc-basic', label: 'Basic', depth: 2 },
  { id: 'toc-controlled', label: 'Controlled', depth: 2 },
  { id: 'toc-faq', label: 'FAQ', depth: 1 },
] as const;

const TableOfContentsExample = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div style={layout}>
      <div ref={scrollRef} style={scroller}>
        {sections.map(({ id, label }) => (
          <section key={id} id={id} style={{ minHeight: '12rem' }}>
            <h3>{label}</h3>
            <p>스크롤하면 오른쪽 목차의 활성 항목이 바뀝니다.</p>
          </section>
        ))}
      </div>
      <TableOfContents items={[...sections]} scrollRef={scrollRef} />
    </div>
  );
};

export default TableOfContentsExample;
