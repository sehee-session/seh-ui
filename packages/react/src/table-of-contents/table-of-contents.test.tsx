import { act, cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TableOfContents } from '../index';
import { pickActiveIndex } from './active-heading';
import * as styles from './table-of-contents.css';

let tops: Record<string, number> = {};

beforeEach(() => {
  tops = {};

  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: HTMLElement) {
      const top = tops[this.id] ?? 0;
      return { top, bottom: top + 50 } as DOMRect;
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

const scrollTo = (
  next: Record<string, number>,
  target: EventTarget = document,
) => {
  tops = next;
  act(() => {
    target.dispatchEvent(new Event('scroll'));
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

  it('offset만큼 아래를 기준선으로 삼는다', () => {
    addHeadings();
    tops = { a: -200, b: 60, c: 300 };
    render(<TableOfContents items={items} offset={80} />);

    expect(link('둘째')).toHaveAttribute('aria-current', 'location');
  });

  it('기준선을 건너뛰어도 스크롤 이벤트로 다시 계산한다', () => {
    addHeadings();
    tops = { a: 10, b: 600, c: 1200 };
    render(<TableOfContents items={items} />);

    scrollTo({ a: -1300, b: -700, c: -100 });

    expect(link('셋째')).toHaveAttribute('aria-current', 'location');
  });

  it('안쪽 스크롤 영역의 위쪽을 기준선으로 삼는다', () => {
    addHeadings();
    const scroller = document.createElement('div');
    scroller.id = 'scroller';
    document.body.append(scroller);
    const scrollRef = { current: scroller };
    tops = { scroller: 500, a: 520, b: 900, c: 1300 };
    render(<TableOfContents items={items} scrollRef={scrollRef} />);

    expect(link('첫째')).toHaveAttribute('aria-current', 'location');

    scrollTo({ scroller: 500, a: 100, b: 480, c: 900 }, scroller);

    expect(link('둘째')).toHaveAttribute('aria-current', 'location');
  });

  it('스크롤이 끝까지 내려가면 마지막 제목이 활성이다', () => {
    addHeadings();
    const scroller = document.createElement('div');
    document.body.append(scroller);
    Object.defineProperties(scroller, {
      scrollHeight: { value: 900 },
      clientHeight: { value: 300 },
      scrollTop: { value: 600, writable: true },
    });
    const scrollRef = { current: scroller };
    tops = { a: -400, b: -100, c: 120 };
    render(<TableOfContents items={items} scrollRef={scrollRef} />);

    expect(link('셋째')).toHaveAttribute('aria-current', 'location');
  });

  it('화면에 보이는 제목을 모두 data-visible로 표시한다', () => {
    addHeadings();
    tops = { a: -400, b: 100, c: 300 };
    render(<TableOfContents items={items} />);

    expect(link('첫째')).not.toHaveAttribute('data-visible');
    expect(link('둘째')).toHaveAttribute('data-visible');
    expect(link('셋째')).toHaveAttribute('data-visible');

    scrollTo({ a: -900, b: -400, c: 100 });

    expect(link('둘째')).not.toHaveAttribute('data-visible');
    expect(link('셋째')).toHaveAttribute('data-visible');
  });

  it('언마운트하면 스크롤 감지를 멈춘다', () => {
    addHeadings();
    tops = { a: -50, b: 100, c: 300 };
    const { unmount } = render(<TableOfContents items={items} />);

    unmount();

    expect(() => scrollTo({ a: -400, b: -100, c: 150 })).not.toThrow();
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
    const ref = React.createRef<HTMLElement>();
    render(<TableOfContents ref={ref} items={items} className="extra" />);

    expect(ref.current).toBe(screen.getByRole('navigation'));
    expect(ref.current).toHaveClass(styles.root, 'extra');
  });
});
