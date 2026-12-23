import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Badge } from '../index';
import * as styles from './badge.css';

describe('Badge', () => {
  it('글자를 담은 span을 렌더링한다', () => {
    render(<Badge>새 글</Badge>);

    expect(screen.getByText('새 글').tagName).toBe('SPAN');
  });

  it('기본은 neutral·md이고 className을 함께 붙인다', () => {
    render(<Badge className="extra">라벨</Badge>);

    expect(screen.getByText('라벨')).toHaveClass(
      styles.badgeVariants.neutral,
      styles.badgeSizes.md,
      'extra',
    );
  });

  it('variant와 size에 맞는 클래스를 붙이고 속성으로 넘기지 않는다', () => {
    render(
      <Badge variant="danger" size="sm">
        실패
      </Badge>,
    );

    const badge = screen.getByText('실패');
    expect(badge).toHaveClass(
      styles.badgeVariants.danger,
      styles.badgeSizes.sm,
    );
    expect(badge).not.toHaveAttribute('variant');
    expect(badge).not.toHaveAttribute('size');
  });

  it('기본 속성과 ref를 그대로 넘긴다', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(
      <Badge ref={ref} title="상태" aria-label="배포 상태">
        완료
      </Badge>,
    );

    expect(ref.current).toBe(screen.getByText('완료'));
    expect(ref.current).toHaveAttribute('title', '상태');
    expect(ref.current).toHaveAttribute('aria-label', '배포 상태');
  });
});
