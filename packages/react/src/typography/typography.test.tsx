import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Typography } from '../index';
import * as styles from './typography.css';

const headings = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const;

describe('Typography', () => {
  it.each(headings)('variant %s이면 같은 제목 태그로 렌더링한다', (variant) => {
    render(<Typography variant={variant}>제목</Typography>);

    expect(
      screen.getByRole('heading', { level: Number(variant[1]) }),
    ).toHaveClass(styles.typographyVariants[variant]);
  });

  it('variant가 없으면 p 태그로 렌더링한다', () => {
    render(<Typography>본문</Typography>);

    const element = screen.getByText('본문');
    expect(element.tagName).toBe('P');
    expect(element).toHaveClass(styles.typographyVariants.p);
  });

  it('as로 태그만 바꾸고 모양은 variant를 따른다', () => {
    render(
      <Typography variant="h4" as="h2">
        제목
      </Typography>,
    );

    expect(screen.getByRole('heading', { level: 2 })).toHaveClass(
      styles.typographyVariants.h4,
    );
    expect(screen.queryByRole('heading', { level: 4 })).toBeNull();
  });

  it('as를 DOM 속성으로 내보내지 않는다', () => {
    render(
      <Typography variant="h4" as="h2">
        제목
      </Typography>,
    );

    expect(screen.getByRole('heading')).not.toHaveAttribute('as');
    expect(screen.getByRole('heading')).not.toHaveAttribute('variant');
  });

  it('className을 함께 붙이고 나머지 props를 전달한다', () => {
    render(
      <Typography variant="h1" className="extra" id="title">
        제목
      </Typography>,
    );

    const element = screen.getByRole('heading');
    expect(element).toHaveClass(styles.typographyVariants.h1, 'extra');
    expect(element).toHaveAttribute('id', 'title');
  });

  it('ref로 렌더링된 요소를 받는다', () => {
    const ref = React.createRef<HTMLParagraphElement>();
    render(<Typography ref={ref}>본문</Typography>);

    expect(ref.current).toBe(screen.getByText('본문'));
  });
});
