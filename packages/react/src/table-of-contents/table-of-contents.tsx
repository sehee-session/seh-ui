import {
  type ComponentProps,
  type RefObject,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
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

type Rail = {
  d: string;
  total: number;
  segments: { start: number; length: number }[];
};

const buildRail = (
  links: HTMLElement[],
  depths: number[],
  step: number,
): Rail => {
  let d = '';
  let total = 0;
  const segments: Rail['segments'] = [];

  links.forEach((link, index) => {
    const x = (depths[index] - 1) * step + 0.5;
    const top = link.offsetTop;
    const bottom = top + link.offsetHeight;
    const start = total;
    const previousX = index > 0 ? (depths[index - 1] - 1) * step + 0.5 : x;

    if (index === 0) {
      d += `M${x} ${top}`;
    }
    if (x !== previousX) {
      d += `L${x} ${top + step}`;
      total += Math.hypot(x - previousX, step);
      d += `L${x} ${bottom}`;
      total += bottom - (top + step);
    } else {
      d += `L${x} ${bottom}`;
      total += bottom - top;
    }
    segments.push({ start, length: total - start });
  });

  return { d, total, segments };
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
  const [observedId, setObservedId, visibleIds] = useActiveHeading(
    items.map((item) => item.id),
    offset,
    scrollRef,
  );
  const currentId = activeId ?? observedId;
  const listRef = useRef<HTMLUListElement>(null);
  const [railShape, setRailShape] = useState<Rail>();
  const [animated, setAnimated] = useState(false);
  const key = items.map((item) => `${item.id}:${item.depth ?? 1}`).join('\n');

  useLayoutEffect(() => {
    const measure = () => {
      const links = [
        ...(listRef.current?.querySelectorAll<HTMLElement>('a') ?? []),
      ];
      if (links.length === 0) return;
      const step =
        parseFloat(getComputedStyle(document.documentElement).fontSize) / 2;
      setRailShape(
        buildRail(
          links,
          items.map((item) => item.depth ?? 1),
          step,
        ),
      );
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [key]);

  useEffect(() => {
    if (railShape) setAnimated(true);
  }, [railShape]);

  const lastWindow = useRef({ start: 0, length: 0 });
  const visibleIndexes = items
    .map((item, index) => (visibleIds.includes(item.id) ? index : -1))
    .filter((index) => index >= 0);
  const currentIndex = items.findIndex((item) => item.id === currentId);
  const segments = railShape?.segments;
  if (segments && visibleIndexes.length > 0) {
    const first = segments[visibleIndexes[0]];
    const last = segments[visibleIndexes[visibleIndexes.length - 1]];
    lastWindow.current = {
      start: first.start,
      length: last.start + last.length - first.start,
    };
  }
  const currentSegment = segments?.[currentIndex];
  const currentOutside =
    currentSegment !== undefined && !visibleIndexes.includes(currentIndex);
  const windows = [
    lastWindow.current,
    {
      start: currentSegment?.start ?? 0,
      length: currentOutside ? currentSegment.length : 0,
    },
  ];

  return (
    <nav
      aria-labelledby={titleId}
      {...props}
      className={join(styles.root, className)}
    >
      <p id={titleId} className={styles.title}>
        {title}
      </p>
      <ul ref={listRef} className={styles.list}>
        {railShape && (
          <svg aria-hidden className={styles.rail}>
            <path d={railShape.d} className={styles.railTrack} />
            {windows.map(({ start, length }, index) => (
              <path
                key={index}
                d={railShape.d}
                className={styles.railActive}
                data-animated={animated ? '' : undefined}
                strokeDasharray={`${length} ${railShape.total}`}
                strokeDashoffset={-start}
              />
            ))}
          </svg>
        )}
        {items.map(({ id, label, depth = 1 }) => (
          <li key={id} className={styles.item}>
            <a
              href={`#${id}`}
              aria-current={id === currentId ? 'location' : undefined}
              data-visible={visibleIds.includes(id) ? '' : undefined}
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
