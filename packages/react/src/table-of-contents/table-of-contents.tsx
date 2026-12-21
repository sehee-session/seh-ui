import { type ComponentProps, type RefObject, useId } from 'react';
import { useActiveHeading } from './active-heading';
import * as styles from './table-of-contents.css';

export type TableOfContentsItem = {
  id: string;
  label: string;
  depth?: keyof typeof styles.linkDepths;
};

type TableOfContentsProps = Omit<ComponentProps<'nav'>, 'title'> & {
  items: TableOfContentsItem[];
  title?: string;
  offset?: number;
  scrollRef?: RefObject<HTMLElement | null>;
  activeId?: string;
  onActiveIdChange?: (id: string) => void;
};

const join = (...classNames: (string | undefined)[]) =>
  classNames.filter(Boolean).join(' ');

export const TableOfContents = ({
  items,
  title = '목차',
  offset = 0,
  scrollRef,
  activeId,
  onActiveIdChange,
  className,
  ...props
}: TableOfContentsProps) => {
  const titleId = useId();
  const [observedId, setObservedId] = useActiveHeading(
    items.map((item) => item.id),
    offset,
    scrollRef,
  );
  const currentId = activeId ?? observedId;

  return (
    <nav
      aria-labelledby={titleId}
      {...props}
      className={join(styles.root, className)}
    >
      <p id={titleId} className={styles.title}>
        {title}
      </p>
      <ul className={styles.list}>
        {items.map(({ id, label, depth = 1 }) => (
          <li key={id} className={styles.item}>
            <a
              href={`#${id}`}
              aria-current={id === currentId ? 'location' : undefined}
              className={join(styles.link, styles.linkDepths[depth])}
              onClick={() => {
                setObservedId(id);
                onActiveIdChange?.(id);
              }}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
