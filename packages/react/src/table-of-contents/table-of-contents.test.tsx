import { act, cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  type Mock,
  vi,
} from 'vitest';
import { TableOfContents } from '../index';
import { pickActiveIndex } from './active-heading';
import * as styles from './table-of-contents.css';

type Observer = {
  callback: () => void;
  options: IntersectionObserverInit;
  observed: Element[];
  disconnect: Mock<() => void>;
};

let observers: Observer[] = [];
let tops: Record<string, number> = {};

beforeEach(() => {
  observers = [];
  tops = {};

  vi.stubGlobal(
    'IntersectionObserver',
    class {
      entry: Observer;
      constructor(callback: () => void, options: IntersectionObserverInit) {
        this.entry = {
          callback,
          options,
          observed: [],
          disconnect: vi.fn(),
        };
        observers.push(this.entry);
      }
      observe(element: Element) {
        this.entry.observed.push(element);
      }
      disconnect() {
        this.entry.disconnect();
      }
    },
  );

  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: HTMLElement) {
      return { top: tops[this.id] ?? 0 } as DOMRect;
    },
  );
});

afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const items = [
  { id: 'a', label: '첫째' },
  { id: 'b', label: '둘째', depth: 2 as const },
  { id: 'c', label: '셋째', depth: 3 as const },
];

const addHeadings = () => {
  items.forEach(({ id }) => {
    const heading = document.createElement('h2');
    heading.id = id;
    document.body.append(heading);
  });
};

const scrollTo = (next: Record<string, number>) => {
  tops = next;
  act(() => {
    observers.at(-1)!.callback();
  });
};

const link = (name: string) => screen.getByRole('link', { name });

describe('pickActiveIndex', () => {
  it('기준선 위로 올라간 마지막 제목을 고른다', () => {
    expect(pickActiveIndex([-300, -20, 120], 0)).toBe(1);
  });

  it('아직 기준선에 닿은 제목이 없으면 첫 제목이다', () => {
    expect(pickActiveIndex([40, 200, 400], 0)).toBe(0);
  });

  it('offset만큼 기준선이 내려간다', () => {
    expect(pickActiveIndex([-300, 60, 120], 80)).toBe(1);
    expect(pickActiveIndex([-300, 60, 120], 0)).toBe(0);
  });
});

describe('TableOfContents', () => {
  it('제목과 항목 링크를 보여주고 nav 이름은 제목이다', () => {
    addHeadings();
    render(<TableOfContents items={items} />);

    expect(
      screen.getByRole('navigation', { name: '목차' }),
    ).toBeInTheDocument();
    expect(link('둘째')).toHaveAttribute('href', '#b');
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('title로 제목 글자를 바꾼다', () => {
    render(<TableOfContents items={items} title="이 페이지" />);

    expect(
      screen.getByRole('navigation', { name: '이 페이지' }),
    ).toBeInTheDocument();
  });

  it('depth에 따라 들여쓰기 클래스를 붙이고 기본은 1이다', () => {
    render(<TableOfContents items={items} />);

    expect(link('첫째')).toHaveClass(styles.linkDepths[1]);
    expect(link('둘째')).toHaveClass(styles.linkDepths[2]);
    expect(link('셋째')).toHaveClass(styles.linkDepths[3]);
  });

  it('처음에는 위치상 현재 제목을 aria-current로 표시한다', () => {
    addHeadings();
    tops = { a: -50, b: 100, c: 300 };
    render(<TableOfContents items={items} />);

    expect(link('첫째')).toHaveAttribute('aria-current', 'location');
    expect(link('둘째')).not.toHaveAttribute('aria-current');
  });

  it('스크롤로 제목이 기준선을 지나면 활성 항목이 바뀐다', () => {
    addHeadings();
    tops = { a: -50, b: 100, c: 300 };
    render(<TableOfContents items={items} />);

    scrollTo({ a: -400, b: -100, c: 150 });

    expect(link('둘째')).toHaveAttribute('aria-current', 'location');
    expect(link('첫째')).not.toHaveAttribute('aria-current');
  });

  it('offset을 관찰 영역과 기준선에 반영한다', () => {
    addHeadings();
    tops = { a: -200, b: 60, c: 300 };
    render(<TableOfContents items={items} offset={80} />);

    expect(link('둘째')).toHaveAttribute('aria-current', 'location');
    expect(observers.at(-1)!.options.rootMargin).toMatch(
      /^-80px 0px -\d+px 0px$/,
    );
  });

  it('제목 요소를 모두 관찰하고, 사라진 요소는 건너뛴다', () => {
    const only = document.createElement('h2');
    only.id = 'a';
    document.body.append(only);
    render(<TableOfContents items={items} />);

    expect(observers.at(-1)!.observed).toEqual([only]);
  });

  it('언마운트하면 관찰을 멈춘다', () => {
    addHeadings();
    const { unmount } = render(<TableOfContents items={items} />);
    const observer = observers.at(-1)!;

    unmount();

    expect(observer.disconnect).toHaveBeenCalled();
  });

  it('항목을 누르면 바로 활성이 되고 onActiveIdChange를 부른다', async () => {
    addHeadings();
    tops = { a: -50, b: 100, c: 300 };
    const onActiveIdChange = vi.fn();
    render(
      <TableOfContents items={items} onActiveIdChange={onActiveIdChange} />,
    );

    await userEvent.click(link('셋째'));

    expect(onActiveIdChange).toHaveBeenCalledWith('c');
    expect(link('셋째')).toHaveAttribute('aria-current', 'location');
  });

  it('activeId를 넘기면 스크롤로 바뀌지 않는다', () => {
    addHeadings();
    tops = { a: -50, b: 100, c: 300 };
    render(<TableOfContents items={items} activeId="c" />);

    scrollTo({ a: -400, b: -100, c: 150 });

    expect(link('셋째')).toHaveAttribute('aria-current', 'location');
    expect(link('둘째')).not.toHaveAttribute('aria-current');
  });

  it('ref와 className을 nav에 붙인다', () => {
    const ref = createRef<HTMLElement>();
    render(<TableOfContents ref={ref} items={items} className="extra" />);

    expect(ref.current).toBe(screen.getByRole('navigation'));
    expect(ref.current).toHaveClass(styles.root, 'extra');
  });
});
