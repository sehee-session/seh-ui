import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Appbar } from './appbar';
import * as styles from './appbar.css';

describe('Appbar', () => {
  it('Root는 header이고 className과 속성, ref를 받는다', () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <Appbar.Root ref={ref} className="extra" id="top">
        내용
      </Appbar.Root>,
    );

    const header = screen.getByRole('banner');
    expect(header).toHaveClass(styles.root, 'extra');
    expect(header).toHaveAttribute('id', 'top');
    expect(header).toHaveTextContent('내용');
    expect(ref.current).toBe(header);
  });

  it.each([
    ['Leading', Appbar.Leading, styles.leading, 'DIV'],
    ['Title', Appbar.Title, styles.title, 'SPAN'],
    ['Actions', Appbar.Actions, styles.actions, 'DIV'],
  ] as const)(
    '%s는 클래스를 합치고 속성과 ref를 넘긴다',
    (_, Part, className, tagName) => {
      const ref = React.createRef<HTMLDivElement>();
      render(
        <Part ref={ref} className="extra" data-testid="part">
          내용
        </Part>,
      );

      const part = screen.getByTestId('part');
      expect(part.tagName).toBe(tagName);
      expect(part).toHaveClass(...className.split(' '), 'extra');
      expect(part).toHaveTextContent('내용');
      expect(ref.current).toBe(part);
    },
  );

  it('넘겨 받은 링크와 버튼을 순서대로 보여준다', () => {
    render(
      <Appbar.Root>
        <Appbar.Leading>
          <a href="/" aria-label="홈">
            ~/
          </a>
        </Appbar.Leading>
        <Appbar.Title>stories</Appbar.Title>
        <Appbar.Actions>
          <button type="button">글쓰기</button>
        </Appbar.Actions>
      </Appbar.Root>,
    );

    expect(screen.getByRole('link', { name: '홈' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByRole('button', { name: '글쓰기' })).toBeInTheDocument();
    expect(screen.getByRole('banner')).toHaveTextContent('~/stories글쓰기');
  });
});
