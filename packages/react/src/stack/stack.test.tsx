import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { HStack, VStack } from '../index';
import * as dividerStyles from '../divider/divider.css';
import * as styles from './stack.css';

const items = (testId: string) =>
  [...screen.getByTestId(testId).children].map((child) =>
    child.getAttribute('role') === 'none' ? '|' : child.textContent,
  );

describe('Stack', () => {
  it('VStack은 세로, HStack은 가로로 쌓고 기본 gap은 md다', () => {
    render(
      <>
        <VStack data-testid="v" />
        <HStack data-testid="h" />
      </>,
    );

    expect(screen.getByTestId('v')).toHaveClass(
      styles.directions.vertical,
      styles.gaps.md,
    );
    expect(screen.getByTestId('h')).toHaveClass(
      styles.directions.horizontal,
      styles.gaps.md,
    );
  });

  it('gap에 spacing 토큰 이름을 주면 그 클래스가 붙는다', () => {
    render(<VStack data-testid="v" gap="2xl" />);

    expect(screen.getByTestId('v')).toHaveClass(styles.gaps['2xl']);
    expect(screen.getByTestId('v')).not.toHaveClass(styles.gaps.md);
  });

  it('divider가 없으면 구분선을 넣지 않는다', () => {
    render(
      <VStack data-testid="v">
        <span>A</span>
        <span>B</span>
      </VStack>,
    );

    expect(items('v')).toEqual(['A', 'B']);
  });

  it('divider면 항목 사이에만 장식용 선을 넣는다', () => {
    render(
      <VStack data-testid="v" divider>
        <span>A</span>
        <span>B</span>
        <span>C</span>
      </VStack>,
    );

    expect(items('v')).toEqual(['A', '|', 'B', '|', 'C']);
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
  });

  it('VStack은 가로선, HStack은 세로선을 넣는다', () => {
    render(
      <>
        <VStack data-testid="v" divider>
          <span>A</span>
          <span>B</span>
        </VStack>
        <HStack data-testid="h" divider>
          <span>A</span>
          <span>B</span>
        </HStack>
      </>,
    );

    expect(screen.getByTestId('v').children[1]).toHaveClass(
      dividerStyles.dividerOrientations.horizontal,
    );
    expect(screen.getByTestId('h').children[1]).toHaveClass(
      dividerStyles.dividerOrientations.vertical,
    );
  });

  it('null이나 false인 자식 앞뒤에는 선이 생기지 않는다', () => {
    render(
      <VStack data-testid="v" divider>
        {false}
        <span>A</span>
        {null}
        <span>B</span>
        {false}
      </VStack>,
    );

    expect(items('v')).toEqual(['A', '|', 'B']);
  });

  it('배열 자식은 펼치고 Fragment는 항목 하나로 센다', () => {
    render(
      <VStack data-testid="v" divider>
        {['A', 'B'].map((name) => (
          <span key={name}>{name}</span>
        ))}
        <>
          <span>C</span>
          <span>D</span>
        </>
      </VStack>,
    );

    expect(items('v')).toEqual(['A', '|', 'B', '|', 'C', 'D']);
  });

  it('className, 나머지 속성, ref를 div에 전달한다', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<HStack ref={ref} className="extra" aria-label="도구" />);

    expect(ref.current?.tagName).toBe('DIV');
    expect(ref.current).toHaveClass('extra', styles.directions.horizontal);
    expect(ref.current).toHaveAttribute('aria-label', '도구');
  });

  it('align 기본값은 VStack이 stretch, HStack이 center고 justify는 start다', () => {
    render(
      <>
        <VStack data-testid="v" />
        <HStack data-testid="h" />
      </>,
    );

    expect(screen.getByTestId('v')).toHaveClass(
      styles.aligns.stretch,
      styles.justifies.start,
    );
    expect(screen.getByTestId('h')).toHaveClass(
      styles.aligns.center,
      styles.justifies.start,
    );
    expect(screen.getByTestId('v')).not.toHaveClass(styles.wrapped);
  });

  it('align, justify, wrap을 주면 기본값 대신 그 클래스가 붙는다', () => {
    render(<HStack data-testid="h" align="end" justify="between" wrap />);

    expect(screen.getByTestId('h')).toHaveClass(
      styles.aligns.end,
      styles.justifies.between,
      styles.wrapped,
    );
    expect(screen.getByTestId('h')).not.toHaveClass(styles.aligns.center);
    expect(screen.getByTestId('h')).not.toHaveClass(styles.justifies.start);
  });

  it('as로 태그를 바꾸고 그 태그의 속성을 전달한다', () => {
    render(
      <>
        <HStack as="nav" aria-label="메뉴" />
        <VStack as="form" aria-label="가입" action="/join" noValidate />
      </>,
    );

    expect(screen.getByRole('navigation', { name: '메뉴' }).tagName).toBe(
      'NAV',
    );

    const form = screen.getByRole('form', { name: '가입' });
    expect(form).toHaveAttribute('action', '/join');
    expect(form).toHaveAttribute('novalidate');
    expect(form).not.toHaveAttribute('as');
  });
});
