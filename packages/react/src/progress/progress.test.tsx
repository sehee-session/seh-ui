import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Progress } from '../index';
import * as styles from './progress.css';

const getBar = () => screen.getByRole('progressbar').firstElementChild;

describe('Progress', () => {
  it('값과 범위를 progressbar 속성으로 알린다', () => {
    render(<Progress value={40} aria-label="업로드" />);

    const progress = screen.getByRole('progressbar', { name: '업로드' });
    expect(progress).toHaveAttribute('aria-valuenow', '40');
    expect(progress).toHaveAttribute('aria-valuemin', '0');
    expect(progress).toHaveAttribute('aria-valuemax', '100');
    expect(getBar()).toHaveStyle({ width: '40%' });
  });

  it('max에 맞춰 비율을 계산한다', () => {
    render(<Progress value={3} max={10} aria-label="단계" />);

    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuemax',
      '10',
    );
    expect(getBar()).toHaveStyle({ width: '30%' });
  });

  it.each([-10, 0, Number.NaN])(
    'max가 %s처럼 유효하지 않으면 기본값 100을 쓴다',
    (max) => {
      render(<Progress value={50} max={max} aria-label="진행" />);

      const progress = screen.getByRole('progressbar');
      expect(progress).toHaveAttribute('aria-valuemax', '100');
      expect(progress).toHaveAttribute('aria-valuenow', '50');
      expect(getBar()).toHaveStyle({ width: '50%' });
    },
  );

  it('범위를 벗어난 값은 0과 max 사이로 맞춘다', () => {
    const { rerender } = render(<Progress value={150} aria-label="진행" />);
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '100',
    );

    rerender(<Progress value={-5} aria-label="진행" />);
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '0',
    );
  });

  it('value가 없으면 aria-valuenow 없이 불확정 애니메이션을 쓴다', () => {
    render(<Progress aria-label="불러오는 중" />);

    expect(screen.getByRole('progressbar')).not.toHaveAttribute(
      'aria-valuenow',
    );
    expect(getBar()).toHaveClass(styles.indeterminateBar);
  });

  it('값이 있으면 불확정 클래스를 붙이지 않는다', () => {
    render(<Progress value={10} aria-label="진행" />);

    expect(getBar()).not.toHaveClass(styles.indeterminateBar);
  });

  it('기본 크기는 md이고 size와 className을 붙인다', () => {
    const { rerender } = render(<Progress value={1} className="extra" />);
    expect(screen.getByRole('progressbar')).toHaveClass(
      styles.progressSizes.md,
      'extra',
    );

    rerender(<Progress value={1} size="lg" />);
    expect(screen.getByRole('progressbar')).toHaveClass(
      styles.progressSizes.lg,
    );
  });

  it('ref로 div 요소를 받는다', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Progress ref={ref} value={1} />);

    expect(ref.current).toBe(screen.getByRole('progressbar'));
  });
});
