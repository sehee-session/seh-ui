import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Appbar } from './appbar';

const height = 56;
let scrollY = 0;
let offsetTop = 0;

const hidden = () => {
  const { translate } = screen.getByRole('banner').style;
  return translate ? -parseFloat(translate.split(' ')[1]!) : 0;
};

const scrollTo = (next: number) => {
  scrollY = next;
  act(() => {
    window.dispatchEvent(new Event('scroll'));
  });
};

beforeEach(() => {
  scrollY = 0;
  offsetTop = 0;
  vi.spyOn(window, 'scrollY', 'get').mockImplementation(() => scrollY);
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(
    height,
  );
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: HTMLElement) {
      const translate = parseFloat(this.style.translate.split(' ')[1] ?? '0');
      const top =
        this.tagName === 'HEADER'
          ? Math.max(offsetTop - scrollY, 0) + translate
          : 0;
      return { top } as DOMRect;
    },
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Appbar.Root hideOnScroll', () => {
  it('켜지 않으면 스크롤해도 움직이지 않는다', () => {
    render(<Appbar.Root>내용</Appbar.Root>);
    scrollTo(500);
    expect(hidden()).toBe(0);
  });

  it('내린 만큼 밀려 사라지고 앱바 높이에서 멈춘다', () => {
    render(<Appbar.Root hideOnScroll>내용</Appbar.Root>);
    scrollTo(20);
    expect(hidden()).toBe(20);
    scrollTo(500);
    expect(hidden()).toBe(height);
  });

  it('어느 위치에서든 올리면 올린 만큼 바로 나타난다', () => {
    render(<Appbar.Root hideOnScroll>내용</Appbar.Root>);
    scrollTo(1000);
    scrollTo(970);
    expect(hidden()).toBe(height - 30);
    scrollTo(900);
    expect(hidden()).toBe(0);
  });

  it('앱바 위에 내용이 있으면 화면 위에 붙기 전에는 숨지 않는다', () => {
    offsetTop = 100;
    render(<Appbar.Root hideOnScroll>내용</Appbar.Root>);
    scrollTo(80);
    expect(hidden()).toBe(0);
    scrollTo(110);
    expect(hidden()).toBe(10);
  });

  it('바 안에 키보드 포커스가 있으면 보이고 숨지 않는다', async () => {
    render(
      <Appbar.Root hideOnScroll>
        <button type="button">글쓰기</button>
      </Appbar.Root>,
    );
    scrollTo(500);
    await userEvent.tab();
    expect(screen.getByRole('button')).toHaveFocus();
    expect(hidden()).toBe(0);
    scrollTo(900);
    expect(hidden()).toBe(0);
  });

  it('숨은 바에 포커스가 가며 브라우저가 스크롤을 옮기면 되돌린다', async () => {
    const restore = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    render(
      <Appbar.Root hideOnScroll>
        <button type="button">글쓰기</button>
      </Appbar.Root>,
    );
    scrollTo(500);
    scrollY = 0;
    await userEvent.tab();
    expect(restore).toHaveBeenCalledWith({ top: 500, behavior: 'instant' });
    expect(hidden()).toBe(0);
  });

  it('동작 줄이기를 켜면 숨지 않는다', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
    }));
    render(<Appbar.Root hideOnScroll>내용</Appbar.Root>);
    scrollTo(500);
    expect(hidden()).toBe(0);
  });

  it('스크롤 상자 안에서는 그 상자의 스크롤을 따라간다', () => {
    render(
      <div data-testid="box" style={{ overflowY: 'auto' }}>
        <Appbar.Root hideOnScroll>내용</Appbar.Root>
      </div>,
    );
    const box = screen.getByTestId('box');
    scrollTo(500);
    expect(hidden()).toBe(0);
    box.scrollTop = 30;
    act(() => {
      box.dispatchEvent(new Event('scroll'));
    });
    expect(hidden()).toBe(30);
  });

  it('끄면 다시 보인다', () => {
    const { rerender } = render(<Appbar.Root hideOnScroll>내용</Appbar.Root>);
    scrollTo(500);
    rerender(<Appbar.Root>내용</Appbar.Root>);
    expect(hidden()).toBe(0);
  });

  it('켜져 있어도 ref를 넘긴다', () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <Appbar.Root ref={ref} hideOnScroll>
        내용
      </Appbar.Root>,
    );
    expect(ref.current).toBe(screen.getByRole('banner'));
  });

  it('서버에서는 hideOnScroll 속성 없는 header로 그린다', () => {
    const html = renderToString(<Appbar.Root hideOnScroll>내용</Appbar.Root>);
    expect(html).toMatch(/^<header class="[^"]+">내용<\/header>$/);
  });
});
